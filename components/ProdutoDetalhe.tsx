import Image from 'next/image';
import type { Product } from '@/models/interfaces';

const API_BASE_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

interface ProdutoDetalheProps {
    product: Product;
}

export default function ProdutoDetalhe({ product }: ProdutoDetalheProps) {
    const displayName = product.title ?? product.name ?? 'Produto sem nome';
    const imageUrl = product.image?.startsWith('http')
        ? product.image
        : `${API_BASE_URL}${product.image ?? ''}`;

    return (
        <article className="my-4 rounded-2xl border border-purple-400/30 bg-purple-950/80 p-6 text-white shadow-md">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex h-52 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-4 sm:w-52">
                    {product.image ? (
                        <Image
                            src={imageUrl}
                            alt={displayName}
                            width={200}
                            height={200}
                            className="h-full w-auto object-contain"
                        />
                    ) : (
                        <span className="text-xs text-neutral-600">Sem imagem</span>
                    )}
                </div>

                <div className="flex flex-1 flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-2xl font-bold">{displayName}</h2>
                        <span className="rounded-full bg-purple-800 px-3 py-1 text-xs font-medium text-purple-100">
                            ID: {product.id}
                        </span>
                    </div>

                    {product.category && (
                        <p className="text-sm text-purple-200">
                            Categoria: <span className="font-medium text-white">{product.category}</span>
                        </p>
                    )}

                    <p className="text-2xl font-bold text-amber-300">
                        {Number(product.price).toFixed(2)} €
                    </p>

                    {product.description && (
                        <p className="mt-1 text-sm leading-relaxed text-purple-100">
                            {product.description}
                        </p>
                    )}

                    {product.rating && (
                        <div className="mt-2 flex items-center gap-4 rounded-lg bg-purple-900/60 px-4 py-2.5 text-sm">
                            <span className="font-semibold text-amber-300">
                                ★ {product.rating.rate} / 5
                            </span>
                            <span className="text-purple-200">
                                ({product.rating.count} avaliações)
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}