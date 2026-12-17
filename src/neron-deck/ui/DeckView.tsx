// TODO: replace with real Neron-Deck spec

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Vault, Bot, MessageSquare, Gamepad2, Puzzle, X,
} from 'lucide-react';
import { useDeckStore } from '@/neron-deck/state/useDeckStore';
import { createPanel } from '@/neron-deck/layout/Panel';
import type { Panel, WidgetKind } from '@/neron-deck/types';

// Placeholder panels mapping to the existing app's features — awaiting real Neron-Deck spec
const SEED_PANELS: Panel[] = [
  createPanel('p1', 'Vault', 'vault', '/vault', 1),
  createPanel('p2', 'Agents', 'agents', '/agents', 1),
  createPanel('p3', 'Chat', 'chat', '/chat', 1),
  createPanel('p4', 'Games', 'games', '/games', 1),
];

const WIDGET_ICONS: Record<WidgetKind, typeof Vault> = {
  vault: Vault,
  agents: Bot,
  chat: MessageSquare,
  games: Gamepad2,
  custom: Puzzle,
};

export default function DeckView() {
  const { layout, setLayout, removePanel } = useDeckStore();

  useEffect(() => {
    if (!layout) {
      setLayout({ id: 'placeholder', name: 'Platzhalter-Deck', panels: SEED_PANELS });
    }
  }, [layout, setLayout]);

  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      <header className="flex items-center gap-3 px-6 h-14 border-b border-zinc-800 shrink-0">
        <LayoutDashboard className="w-5 h-5 text-blue-400" />
        <h1 className="text-sm font-semibold">Neron-Deck — Dashboard (Platzhalter)</h1>
        <span className="text-[11px] text-amber-400/80 ml-2">
          // TODO: replace with real Neron-Deck spec
        </span>
        <span className="ml-auto text-xs text-zinc-500">
          {layout?.panels.length ?? 0} Panels
        </span>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {layout?.panels.map((panel) => {
            const Icon = WIDGET_ICONS[panel.widget];
            const inner = (
              <>
                <Icon className="w-8 h-8 text-zinc-500 mb-3" strokeWidth={1.5} />
                <p className="text-sm font-medium text-zinc-200">{panel.title}</p>
                <p className="text-[11px] text-zinc-600 mt-1">
                  {panel.route ? `→ ${panel.route}` : 'Kein Ziel'}
                </p>
              </>
            );
            return (
              <div
                key={panel.id}
                className={`group relative rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 flex flex-col items-start transition-colors ${
                  panel.route ? 'hover:border-blue-500/50' : ''
                }`}
              >
                {panel.route ? (
                  <Link to={panel.route} className="absolute inset-0" aria-label={panel.title} />
                ) : null}
                {inner}
                <button
                  onClick={() => removePanel(panel.id)}
                  className="absolute top-2 right-2 p-1 rounded text-zinc-600 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
                  title="Panel entfernen"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {layout && layout.panels.length === 0 && (
          <p className="text-sm text-zinc-500 text-center py-12">
            Keine Panels — Seite neu laden, um den Platzhalter wiederherzustellen.
          </p>
        )}
      </div>
    </div>
  );
}
