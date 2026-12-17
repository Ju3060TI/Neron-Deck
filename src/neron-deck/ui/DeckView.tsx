// TODO: replace with real Neron-Deck spec

import { useEffect } from 'react';
import { Layers, Shuffle, Play, RotateCcw } from 'lucide-react';
import { useDeckStore } from '@/neron-deck/state/useDeckStore';
import { createCard } from '@/neron-deck/deck/Card';

// Placeholder seed cards — awaiting real Neron-Deck spec
const SEED_CARDS = [
  createCard('c1', 'Platzhalter-Karte 1'),
  createCard('c2', 'Platzhalter-Karte 2'),
  createCard('c3', 'Platzhalter-Karte 3'),
  createCard('c4', 'Platzhalter-Karte 4'),
  createCard('c5', 'Platzhalter-Karte 5'),
];

export default function DeckView() {
  const { deck, drawn, setDeck, shuffle, drawCard, reset } = useDeckStore();

  useEffect(() => {
    if (!deck) setDeck(SEED_CARDS);
  }, [deck, setDeck]);

  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      <header className="flex items-center gap-3 px-6 h-14 border-b border-zinc-800 shrink-0">
        <Layers className="w-5 h-5 text-blue-400" />
        <h1 className="text-sm font-semibold">Neron-Deck — Platzhalter-Ansicht</h1>
        <span className="text-[11px] text-amber-400/80 ml-2">
          // TODO: replace with real Neron-Deck spec
        </span>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={shuffle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" /> Mischen
          </button>
          <button
            onClick={drawCard}
            disabled={!deck || deck.cards.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
          >
            <Play className="w-3.5 h-3.5" /> Ziehen
          </button>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Zurücksetzen
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {deck?.cards.map((card) => (
            <div
              key={card.id}
              className="aspect-[2/3] rounded-xl border border-zinc-700 bg-zinc-900/70 flex flex-col items-center justify-center p-3 text-center hover:border-blue-500/50 transition-colors"
            >
              <Layers className="w-6 h-6 text-zinc-600 mb-2" strokeWidth={1.5} />
              <p className="text-xs text-zinc-400">{card.title}</p>
            </div>
          ))}
        </div>

        {drawn.length > 0 && (
          <div className="mt-8">
            <h2 className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              Gezogen ({drawn.length})
            </h2>
            <ul className="flex flex-wrap gap-2">
              {drawn.map((card, i) => (
                <li
                  key={`${card.id}-${i}`}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-xs text-zinc-200"
                >
                  {card.title}
                </li>
              ))}
            </ul>
          </div>
        )}

        {deck && deck.cards.length === 0 && (
          <p className="text-sm text-zinc-500 text-center py-12">
            Alle Karten gezogen — zurücksetzen, um neu zu starten.
          </p>
        )}
      </div>
    </div>
  );
}
