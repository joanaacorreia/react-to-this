'use client';

import { useEffect, useState } from 'react';

interface ContadorPersonalizadoProps {
  title: string;
}

function getStorageKey(title: string): string {
  return `likes_tecnologia_${encodeURIComponent(title)}`;
}

export default function ContadorPersonalizado({
  title,
}: ContadorPersonalizadoProps) {
  const [likes, setLikes] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    const key = getStorageKey(title);
    const saved = localStorage.getItem(key);

    if (saved !== null) {
      const parsed = Number(saved);
      setLikes(!Number.isNaN(parsed) && parsed >= 0 ? parsed : 0);
    } else {
      setLikes(0);
    }

    setIsLoaded(true);
  }, [title]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(getStorageKey(title), String(likes));
  }, [title, likes, isLoaded]);

  function handleLike() {
    setLikes((prev) => prev + 1);
  }

  return (
    <button
      type="button"
      onClick={handleLike}
      aria-label={`Gostar de ${title}`}
      className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-purple-500 active:scale-95"
    >
      <span>♥</span>
      <span>Like</span>
      <span className="rounded-full bg-purple-900/80 px-2 py-0.5 text-xs font-semibold">
        {likes}
      </span>
    </button>
  );
}