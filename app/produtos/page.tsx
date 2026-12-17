'use client';

import { useEffect, useState } from 'react';
import useSWR from 'swr';
import ProdutoCard from '@/components/ProdutoCard';
import type { Product } from '@/models/interfaces';

interface CategoryItem {
    id?: number | string;
    name?: string;
    title?: string;
}

type SortOption =
    | 'default'
    | 'name-asc'
    | 'name-desc'
    | 'price-asc'
    | 'price-desc';

const API_BASE_URL = 'https://deisishop.pw.deisi.ulusofona.pt';
const PRODUCTS_URL = `${API_BASE_URL}/products`;
const CATEGORIES_URL = `${API_BASE_URL}/categories`;
const BUY_URL = `${API_BASE_URL}/buy`;
const CART_STORAGE_KEY = 'deisi_shop_cart';

async function fetcher<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Erro ao obter dados (${res.status} ${res.statusText})`);
    }
    return res.json() as Promise<T>;
}

export default function ProdutosPage() {
    const {
        data: products,
        error,
        isLoading,
    } = useSWR<Product[]>(PRODUCTS_URL, fetcher);

    const { data: categories } = useSWR<Array<string | CategoryItem>>(
        CATEGORIES_URL,
        fetcher
    );

    // Pesquisa e ordenação
    const [search, setSearch] = useState<string>('');
    const [sortBy, setSortBy] = useState<SortOption>('default');
    const [filteredData, setFilteredData] = useState<Product[]>([]);

    // Carrinho (persistido em localStorage)
    const [cart, setCart] = useState<Product[]>([]);
    const [cartLoaded, setCartLoaded] = useState<boolean>(false);

    // Checkout / Comprar
    const [estudanteDEISI, setEstudanteDEISI] = useState<boolean>(false);
    const [cupao, setCupao] = useState<string>('');
    const [nomeCliente, setNomeCliente] = useState<string>('');
    const [isBuying, setIsBuying] = useState<boolean>(false);
    const [buyResponse, setBuyResponse] = useState<unknown>(null);
    const [buyError, setBuyError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    setCart(parsed);
                }
            }
        } catch {
            setCart([]);
        } finally {
            setCartLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (!cartLoaded) return;
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }, [cart, cartLoaded]);

    useEffect(() => {
        if (!Array.isArray(products)) {
            setFilteredData([]);
            return;
        }

        const query = search.toLowerCase();
        const matches = products.filter((product) => {
            const productName = (product.title ?? product.name ?? '').toLowerCase();
            return productName.includes(query);
        });

        const sorted = [...matches].sort((a, b) => {
            const nameA = (a.title ?? a.name ?? '').toLowerCase();
            const nameB = (b.title ?? b.name ?? '').toLowerCase();
            const priceA = Number(a.price) || 0;
            const priceB = Number(b.price) || 0;

            switch (sortBy) {
                case 'name-asc':
                    return nameA.localeCompare(nameB, 'pt');
                case 'name-desc':
                    return nameB.localeCompare(nameA, 'pt');
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                default:
                    return 0;
            }
        });

        setFilteredData(sorted);
    }, [products, search, sortBy]);

    function handleAddToCart(product: Product) {
        setCart((prev) => [...prev, product]);
    }

    function handleRemoveFromCart(indexToRemove: number) {
        setCart((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    }

    const totalCost = cart.reduce(
        (sum, item) => sum + (Number(item.price) || 0),
        0
    );

    async function handleComprar() {
        setIsBuying(true);
        setBuyError(null);
        setBuyResponse(null);

        try {
            const res = await fetch(BUY_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    products: cart.map((item) => Number(item.id)),
                    student: estudanteDEISI,
                    coupon: cupao.trim(),
                    name: nomeCliente.trim(),
                }),
            });

            const data = await res.json().catch(() => null);

            if (!res.ok) {
                throw new Error(
                    data?.message || data?.error || `Erro na compra (${res.status})`
                );
            }

            setBuyResponse(data);
            setCart([]);
        } catch (err) {
            setBuyError(
                err instanceof Error
                    ? err.message
                    : 'Erro inesperado ao concluir a compra.'
            );
        } finally {
            setIsBuying(false);
        }
    }

    return (
        <section className="flex flex-col gap-8 text-white">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">DEISI Shop — Produtos</h2>
                {Array.isArray(categories) && categories.length > 0 && (
                    <p className="text-xs text-purple-200">
                        Categorias:{' '}
                        {categories
                            .map((cat) =>
                                typeof cat === 'string' ? cat : cat.name ?? cat.title ?? ''
                            )
                            .filter(Boolean)
                            .join(', ')}
                    </p>
                )}
            </div>

            {/* Pesquisa e Ordenação */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="pesquisa-produto" className="text-sm font-medium">
                        Pesquisar produto por nome:
                    </label>
                    <input
                        id="pesquisa-produto"
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Ex: t-shirt, caneca, hoodie..."
                        className="rounded-lg border border-purple-400/40 bg-purple-950/70 px-3 py-2 text-sm text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="ordenar-produtos" className="text-sm font-medium">
                        Ordenar por:
                    </label>
                    <select
                        id="ordenar-produtos"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="rounded-lg border border-purple-400/40 bg-purple-950/70 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-300"
                    >
                        <option value="default">Padrão</option>
                        <option value="name-asc">Nome (A → Z)</option>
                        <option value="name-desc">Nome (Z → A)</option>
                        <option value="price-asc">Preço (Crescente)</option>
                        <option value="price-desc">Preço (Decrescente)</option>
                    </select>
                </div>
            </div>

            {/* Catálogo */}
            {isLoading && (
                <p className="rounded-lg bg-purple-950/60 p-4 text-sm text-purple-200">
                    A carregar produtos...
                </p>
            )}

            {error && (
                <div className="rounded-lg border border-red-400/50 bg-red-950/70 p-4 text-sm text-red-200">
                    Erro ao carregar produtos: {error.message}
                </div>
            )}

            {!isLoading && !error && (
                <>
                    {filteredData.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {filteredData.map((product, idx) => (
                                <ProdutoCard
                                    key={`${product.id}-${idx}`}
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-purple-200">
                            Nenhum produto encontrado para &ldquo;{search}&rdquo;.
                        </p>
                    )}
                </>
            )}

            {/* Carrinho e Comprar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-purple-400/30 bg-purple-950/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">Carrinho ({cart.length})</h3>
                    <p className="text-lg font-bold text-amber-300">
                        Total: {totalCost.toFixed(2)} €
                    </p>
                </div>

                {cart.length === 0 ? (
                    <p className="text-sm text-purple-200">O carrinho está vazio.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {cart.map((item, idx) => (
                            <ProdutoCard
                                key={`cart-${item.id}-${idx}`}
                                product={item}
                                onRemoveFromCart={() => handleRemoveFromCart(idx)}
                            />
                        ))}
                    </div>
                )}

                <div className="mt-2 flex flex-col gap-3 border-t border-purple-400/20 pt-4">
                    <label className="inline-flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={estudanteDEISI}
                            onChange={(e) => setEstudanteDEISI(e.target.checked)}
                            className="h-4 w-4 rounded border-purple-400 bg-purple-900 text-purple-500"
                        />
                        <span>Estudante DEISI</span>
                    </label>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="nome-cliente" className="text-sm font-medium">
                            Nome:
                        </label>
                        <input
                            id="nome-cliente"
                            type="text"
                            value={nomeCliente}
                            onChange={(e) => setNomeCliente(e.target.value)}
                            placeholder="O seu nome"
                            className="rounded-lg border border-purple-400/40 bg-purple-900 px-3 py-2 text-sm text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="cupao-desconto" className="text-sm font-medium">
                            Cupão de desconto:
                        </label>
                        <input
                            id="cupao-desconto"
                            type="text"
                            value={cupao}
                            onChange={(e) => setCupao(e.target.value)}
                            placeholder="Ex: DEISI10"
                            className="rounded-lg border border-purple-400/40 bg-purple-900 px-3 py-2 text-sm text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={handleComprar}
                        disabled={isBuying || cart.length === 0}
                        className="mt-1 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {isBuying ? 'A processar compra...' : 'Comprar'}
                    </button>
                </div>

                {buyError && (
                    <div className="rounded-lg border border-red-400/50 bg-red-950/80 p-3 text-sm text-red-200">
                        {buyError}
                    </div>
                )}

                {buyResponse !== null && (
                    <div className="rounded-lg border border-emerald-400/40 bg-emerald-950/60 p-3 text-xs">
                        <p className="mb-1 font-semibold text-emerald-200">
                            Resposta da compra:
                        </p>
                        <pre className="overflow-auto text-emerald-100">
                            {JSON.stringify(buyResponse, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </section>
    );
}