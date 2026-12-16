'use client';

import { useEffect, useState } from 'react';

function formatarHora(data: Date): string {
  return data.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function Relogio() {
  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    setHora(formatarHora(new Date()));

    const intervalo = setInterval(() => {
      setHora(formatarHora(new Date()));
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return <span>{hora ?? '--:--:--'}</span>;
}