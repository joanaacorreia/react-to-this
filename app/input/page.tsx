'use client';

import { FormEvent, useState } from 'react';
import tecnologiasData from '@/app/data/tecnologias.json';

interface Tarefa {
  id: number;
  texto: string;
  categoria: string;
}

const CATEGORIAS: string[] = Array.isArray(tecnologiasData)
  ? tecnologiasData.map((item: { title: string }) => item.title)
  : ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React.js', 'Next.js'];

export default function InputPage() {
  const [textoDigitado, setTextoDigitado] = useState<string>('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>(
    CATEGORIAS[0] ?? 'Geral'
  );

  const [novaTarefa, setNovaTarefa] = useState<string>('');
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [textoEdicao, setTextoEdicao] = useState<string>('');
  const [categoriaEdicao, setCategoriaEdicao] = useState<string>('');

  function handleAdicionarTarefa(e: FormEvent) {
    e.preventDefault();
    const tituloLimpo = novaTarefa.trim();
    if (!tituloLimpo) return;

    const nova: Tarefa = {
      id: Date.now(),
      texto: tituloLimpo,
      categoria: categoriaSelecionada,
    };

    setTarefas((prev) => [...prev, nova]);
    setNovaTarefa('');
  }

  function iniciarEdicao(tarefa: Tarefa) {
    setEditandoId(tarefa.id);
    setTextoEdicao(tarefa.texto);
    setCategoriaEdicao(tarefa.categoria);
  }

  function guardarEdicao(id: number) {
    const tituloLimpo = textoEdicao.trim();
    if (!tituloLimpo) return;

    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, texto: tituloLimpo, categoria: categoriaEdicao }
          : t
      )
    );
    setEditandoId(null);
    setTextoEdicao('');
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setTextoEdicao('');
  }

  function apagarTarefa(id: number) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
    if (editandoId === id) {
      cancelarEdicao();
    }
  }

  return (
    <section className="flex flex-col gap-6 text-white">
      <h2 className="text-2xl font-bold">Input e Lista de Tarefas</h2>

      {/* 1 & 2. Input de texto com pré-visualização em tempo real */}
      <div className="flex flex-col gap-2 rounded-xl bg-purple-950/60 p-4">
        <label htmlFor="live-input" className="text-sm font-medium">
          Texto em tempo real:
        </label>
        <input
          id="live-input"
          type="text"
          value={textoDigitado}
          onChange={(e) => setTextoDigitado(e.target.value)}
          placeholder="Escreve algo aqui..."
          className="rounded-lg border border-purple-400/40 bg-purple-900 px-3 py-2 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
        />
        <p className="mt-1 text-sm text-purple-200">
          Pré-visualização:{' '}
          <span className="font-semibold text-white">
            {textoDigitado || '—'}
          </span>
        </p>
      </div>

      {/* 3 & 4. Seletor de tecnologia/categoria + formulário de tarefas */}
      <form
        onSubmit={handleAdicionarTarefa}
        className="flex flex-col gap-3 rounded-xl bg-purple-950/60 p-4"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="categoria-select" className="text-sm font-medium">
            Tecnologia / Categoria:
          </label>
          <select
            id="categoria-select"
            value={categoriaSelecionada}
            onChange={(e) => setCategoriaSelecionada(e.target.value)}
            className="rounded-lg border border-purple-400/40 bg-purple-900 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="nova-tarefa" className="text-sm font-medium">
            Nova tarefa:
          </label>
          <div className="flex gap-2">
            <input
              id="nova-tarefa"
              type="text"
              value={novaTarefa}
              onChange={(e) => setNovaTarefa(e.target.value)}
              placeholder="Ex: Rever hooks no React..."
              className="flex-1 rounded-lg border border-purple-400/40 bg-purple-900 px-3 py-2 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <button
              type="submit"
              className="rounded-lg bg-purple-500 px-4 py-2 font-medium text-white transition hover:bg-purple-400"
            >
              Inserir
            </button>
          </div>
        </div>
      </form>

      {/* Lista de tarefas com editar e apagar */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold">Tarefas</h3>

        {tarefas.length === 0 ? (
          <p className="text-sm text-purple-200">
            Ainda não existem tarefas. Adiciona uma acima.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {tarefas.map((tarefa) => (
              <li
                key={tarefa.id}
                className="flex flex-col justify-between gap-2 rounded-lg bg-purple-950/80 p-3 sm:flex-row sm:items-center"
              >
                {editandoId === tarefa.id ? (
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={textoEdicao}
                      onChange={(e) => setTextoEdicao(e.target.value)}
                      className="flex-1 rounded border border-purple-400/40 bg-purple-900 px-2.5 py-1.5 text-sm text-white"
                    />
                    <select
                      value={categoriaEdicao}
                      onChange={(e) => setCategoriaEdicao(e.target.value)}
                      className="rounded border border-purple-400/40 bg-purple-900 px-2.5 py-1.5 text-sm text-white"
                    >
                      {CATEGORIAS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => guardarEdicao(tarefa.id)}
                        className="rounded bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-500"
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        onClick={cancelarEdicao}
                        className="rounded bg-purple-700 px-3 py-1 text-xs font-medium text-white hover:bg-purple-600"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium">{tarefa.texto}</span>
                      <span className="rounded-full bg-purple-800 px-2.5 py-0.5 text-xs text-purple-200">
                        {tarefa.categoria}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => iniciarEdicao(tarefa)}
                        className="rounded bg-amber-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-amber-500"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => apagarTarefa(tarefa.id)}
                        className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-red-500"
                      >
                        Apagar
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}