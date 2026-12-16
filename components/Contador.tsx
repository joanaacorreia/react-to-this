'use client';

import { useEffect, useState } from 'react';

const MIN = 0;
const MAX = 10;
const STORAGE_KEY_VALUE = 'contador_valor';
const STORAGE_KEY_HISTORY = 'contador_historico';

function getColorClass(value: number): string {
    if (value <= 3) return 'text-red-500';
    if (value <= 7) return 'text-yellow-400';
    return 'text-green-400';
}

export default function Contador() {
    const [count, setCount] = useState<number>(0);
    const [history, setHistory] = useState<number[]>([0]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedValue = localStorage.getItem(STORAGE_KEY_VALUE);
        const savedHistory = localStorage.getItem(STORAGE_KEY_HISTORY);

        let initialCount = 0;
        if (savedValue !== null) {
            const parsed = Number(savedValue);
            if (!Number.isNaN(parsed)) {
                initialCount = Math.min(MAX, Math.max(MIN, parsed));
            }
        }

        let initialHistory: number[] = [initialCount];
        if (savedHistory) {
            try {
                const parsedHistory = JSON.parse(savedHistory);
                if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
                    initialHistory = parsedHistory.map((n) => Number(n));
                }
            } catch {
                initialHistory = [initialCount];
            }
        }

        setCount(initialCount);
        setHistory(initialHistory);
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem(STORAGE_KEY_VALUE, String(count));
        localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    }, [count, history, isLoaded]);

    function updateCount(nextValue: number) {
        const clamped = Math.min(MAX, Math.max(MIN, nextValue));
        setCount(clamped);
        setHistory((prev) => [...prev, clamped]);
    }

    function handleIncrement() {
        updateCount(count + 1);
    }

    function handleDecrement() {
        updateCount(count - 1);
    }

    function handleReset() {
        updateCount(0);
    }

    return (
        <div className="flex flex-col items-center gap-6">
            <div className={`text-6xl font-bold ${getColorClass(count)}`}>
                {count}
            </div>

            <p className="text-sm text-purple-200">
                Intervalo permitido: {MIN} a {MAX}
            </p>

            <div className="flex flex-wrap justify-center gap-3">
                <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={count <= MIN}
                    className="rounded-lg bg-purple-950 px-4 py-2 font-medium text-white transition hover:bg-purple-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    -1 (Decrementar)
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-500"
                >
                    Reset
                </button>

                <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={count >= MAX}
                    className="rounded-lg bg-purple-950 px-4 py-2 font-medium text-white transition hover:bg-purple-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    +1 (Incrementar)
                </button>
            </div>

            <div className="w-full max-w-xs text-left">
                <h3 className="mb-2 text-base font-semibold">Histórico de valores</h3>
                <ul className="max-h-48 list-disc space-y-1 overflow-y-auto pl-5 text-sm text-purple-100">
                    {history.map((val, index) => (
                        <li key={`${index}-${val}`} className={getColorClass(val)}>
                            {val}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}