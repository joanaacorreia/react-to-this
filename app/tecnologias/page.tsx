'use client';

import { useState } from 'react';
import tecnologiasData from '@/app/data/tecnologias.json';
import TecnologiaCard, {
  type TecnologiaItem,
} from '@/components/TecnologiaCard';
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard';

export default function TecnologiasPage() {
  const tecnologias: TecnologiaItem[] = Array.isArray(tecnologiasData)
    ? tecnologiasData
    : [];

  const [selecionada, setSelecionada] = useState<TecnologiaItem | null>(
    tecnologias[0] ?? null
  );

  return (
    <section className="flex flex-col gap-6 text-white">
      <h2 className="text-2xl font-bold">Tecnologias</h2>

      {selecionada && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Detalhe da tecnologia</h3>
            <button
              type="button"
              onClick={() => setSelecionada(null)}
              className="text-xs text-purple-200 underline hover:text-white"
            >
              Fechar detalhe
            </button>
          </div>
          <TecnologiaDetailsCard tecnologia={selecionada} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tecnologias.map((tec) => (
          <div
            key={tec.title}
            onClick={() => setSelecionada(tec)}
            className="cursor-pointer"
          >
            <TecnologiaCard tecnologia={tec} />
          </div>
        ))}
      </div>
    </section>
  );
}