import Image from 'next/image';
import ContadorPersonalizado from '@/components/ContadorPersonalizado';
import type { TecnologiaItem } from '@/components/TecnologiaCard';

interface TecnologiaDetailsCardProps {
  tecnologia: TecnologiaItem;
}

export default function TecnologiaDetailsCard({
  tecnologia,
}: TecnologiaDetailsCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-purple-400/30 bg-purple-950/70 p-6 text-white">
      <div className="flex items-center gap-4">
        <Image
          src={`/tecnologias/${tecnologia.image}`}
          alt={`Logotipo de ${tecnologia.title}`}
          width={64}
          height={64}
          unoptimized
          className="h-16 w-auto object-contain"
        />

        <div>
          <h2 className="text-2xl font-bold">{tecnologia.title}</h2>
          <p className="text-sm font-medium text-amber-400">
            Rating: {tecnologia.rating} / 5
          </p>
        </div>
      </div>

      <p className="text-base text-purple-100">{tecnologia.description}</p>

      <div className="pt-2">
        <ContadorPersonalizado title={tecnologia.title} />
      </div>
    </article>
  );
}