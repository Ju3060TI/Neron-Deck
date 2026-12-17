// TODO: replace with real Neron-Deck spec

import type { DeckLayout, Panel } from '@/neron-deck/types';

export function createDeckLayout(id: string, name: string, panels: Panel[] = []): DeckLayout {
  // TODO: replace with real Neron-Deck spec
  return { id, name, panels };
}

export function addPanel(layout: DeckLayout, panel: Panel): DeckLayout {
  // TODO: replace with real Neron-Deck spec
  return { ...layout, panels: [...layout.panels, panel] };
}

export function removePanel(layout: DeckLayout, panelId: string): DeckLayout {
  // TODO: replace with real Neron-Deck spec
  return { ...layout, panels: layout.panels.filter((p) => p.id !== panelId) };
}

export function movePanel(layout: DeckLayout, panelId: string, toIndex: number): DeckLayout {
  // TODO: replace with real Neron-Deck spec
  const from = layout.panels.findIndex((p) => p.id === panelId);
  if (from === -1) return layout;
  const panels = [...layout.panels];
  const [panel] = panels.splice(from, 1);
  panels.splice(Math.max(0, Math.min(toIndex, panels.length)), 0, panel);
  return { ...layout, panels };
}
