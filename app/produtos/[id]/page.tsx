'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import ProdutoDetalhe from '@/components/ProdutoDetalhe';
import type { Product } from '@/models/interfaces';

const API_BASE_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

async function fetcher<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Erro ao obter produto (${res.status} ${res.statusText})`);
    }
    return res.json() as Promise<T>;
}

function ProdutoDetalheContent() {
    const params = useParams<{ id: string }>();
    const id = params?.id;

    const {
        data: product,
        error,
        isLoading,
    } = useSWR<Product>(
        id ? `${API_BASE_URL}/products/${id}` : null,
        fetcher
    );

    return (
        <>
            {isLoading && (
                <p className="rounded-lg bg-purple-950/60 p-4 text-sm text-purple-200">
                    A carregar detalhes do produto...
                </p>
            )}

            {error && (
                <div className="rounded-lg border border-red-400/50 bg-red-950/70 p-4 text-sm text-red-200">
                    Erro ao carregar o produto: {error.message}
                </div>
            )}

            {!isLoading && !error && product && <ProdutoDetalhe product={product} />}
        </>
    );
}

export default function ProdutoDetalhePage() {
    return (
        <section className="flex flex-col gap-4 text-white">
            <div>
                <Link
                    href="/produtos"
                    className="inline-block rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
                >
                    ← Voltar aos produtos
                </Link>
            </div>

            <Suspense
                fallback={
                    <p className="rounded-lg bg-purple-950/60 p-4 text-sm text-purple-200">
                        A carregar detalhes do produto...
                    </p>
                }
            >
                <ProdutoDetalheContent />
            </Suspense>
        </section>
    );
}