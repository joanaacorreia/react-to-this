import Image from 'next/image';
import ContadorPersonalizado from '@/components/ContadorPersonalizado';

export interface TecnologiaItem {
  title: string;
  image: string;
  description: string;
  rating: number;
}

interface TecnologiaCardProps {
  tecnologia: TecnologiaItem;
}

export default function TecnologiaCard({ tecnologia }: TecnologiaCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-purple-400/30 bg-purple-950/60 p-4 text-white shadow-sm">
      <div>
        <div className="mb-3 flex h-14 items-center">
          <Image
            src={`/tecnologias/${tecnologia.image}`}
            alt={`Logotipo de ${tecnologia.title}`}
            width={48}
            height={48}
            unoptimized
            className="h-12 w-auto object-contain"
          />
        </div>

        <h3 className="text-lg font-semibold">{tecnologia.title}</h3>
        <p className="mt-1 text-sm text-purple-100">{tecnologia.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-amber-400">
          Rating: {tecnologia.rating} / 5
        </span>

        <ContadorPersonalizado title={tecnologia.title} />
      </div>
    </article>
  );
}