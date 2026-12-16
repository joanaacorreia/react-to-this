import Image from 'next/image';
import tecnologias from '@/app/data/tecnologias.json';

interface Tecnologia {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export default function page() {
  const titulo = 'Tecnologias Exploradas';
  const listaTecnologias: Tecnologia[] = JSON.parse(
    JSON.stringify(tecnologias)
  );

  return (
    <>
      <section className="p-6">
        <h2 className="mb-6 text-2xl font-bold">{titulo}</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listaTecnologias.map((tec) => (
            <article
              key={tec.title}
              className="flex flex-col justify-between rounded-xl border border-gray-200 p-4 shadow-sm"
            >
              <div>
                <div className="mb-3 flex h-14 items-center">
                  <Image
                    src={`/tecnologias/${tec.image}`}
                    alt={`Logotipo de ${tec.title}`}
                    width={48}
                    height={48}
                    className="h-12 w-auto object-contain"
                  />
                </div>

                <h3 className="text-lg font-semibold">{tec.title}</h3>
                <p className="mt-1 text-sm text-white">{tec.description}</p>
              </div>

              <div className="mt-4 text-sm font-medium text-amber-600">
                Rating: {tec.rating} / 5
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}