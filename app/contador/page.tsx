import Contador from '@/components/Contador';

export default function ContadorPage() {
  return (
    <section className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold">Contador</h2>
      <Contador />
    </section>
  );
}