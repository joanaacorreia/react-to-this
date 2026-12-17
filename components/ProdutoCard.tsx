import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/models/interfaces';

const API_BASE_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

interface ProdutoCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
    onRemoveFromCart?: (product: Product) => void;
}

export default function ProdutoCard({
    product,
    onAddToCart,
    onRemoveFromCart,
}: ProdutoCardProps) {
    const displayName = product.title ?? product.name ?? 'Produto sem nome';
    const imageUrl = product.image?.startsWith('http')
        ? product.image
        : `${API_BASE_URL}${product.image ?? ''}`;

    return (
        <article className="flex flex-col justify-between rounded-xl border border-purple-400/30 bg-purple-950/60 p-4 text-white">
            <div>
                <div className="mb-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-lg bg-white/95 p-2">
                    {product.image ? (
                        <Image
                            src={imageUrl}
                            alt={displayName}
                            width={160}
                            height={160}
                            className="h-full w-auto object-contain"
                        />
                    ) : (
                        <span className="text-xs text-neutral-600">Sem imagem</span>
                    )}
                </div>

                <h3 className="text-base font-semibold">{displayName}</h3>
                {product.category && (
                    <p className="mt-0.5 text-xs text-purple-200">{product.category}</p>
                )}
            </div>

            <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-bold text-amber-300">
                        {Number(product.price).toFixed(2)} €
                    </p>

                    <Link
                        href={`/produtos/${product.id}`}
                        className="rounded-lg bg-purple-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-purple-600"
                    >
                        +info
                    </Link>
                </div>

                {onAddToCart && (
                    <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="w-full rounded-lg bg-purple-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-purple-400"
                    >
                        Adicionar ao carrinho
                    </button>
                )}

                {onRemoveFromCart && (
                    <button
                        type="button"
                        onClick={() => onRemoveFromCart(product)}
                        className="w-full rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
                    >
                        Remover do carrinho
                    </button>
                )}
            </div>
        </article>
    );
}