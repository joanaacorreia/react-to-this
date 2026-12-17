import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex w-full max-w-2xl flex-col items-center gap-3">
      <h1 className="text-2xl font-bold">React &amp; Next.js</h1>

      <nav aria-label="Main navigation" className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="hover:underline">
          Início
        </Link>
        <Link href="/sobre" className="hover:underline">
          Sobre
        </Link>
        <Link href="/caracteristicas" className="hover:underline">
          Características
        </Link>
        <Link href="/tecnologias" className="hover:underline">
          Tecnologias
        </Link>
        <Link href="/contador" className="hover:underline">
          Contador
        </Link>
        <Link href="/input" className="hover:underline">
          Input
        </Link>
        <Link href="/produtos" className="font-semibold text-amber-300 hover:underline">
          Produtos
        </Link>
      </nav>
    </header>
  );
}