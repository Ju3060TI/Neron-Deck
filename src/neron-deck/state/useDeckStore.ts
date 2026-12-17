// TODO: replace with real Neron-Deck spec

import { create } from 'zustand';
import type { DeckLayout, Panel } from '@/neron-deck/types';
import { addPanel, removePanel, movePanel } from '@/neron-deck/layout/DeckLayout';

interface DeckStore {
  layout: DeckLayout | null;
  setLayout: (layout: DeckLayout) => void;
  addPanel: (panel: Panel) => void;
  removePanel: (panelId: string) => void;
  movePanel: (panelId: string, toIndex: number) => void;
  reset: () => void;
}

// Placeholder state — awaiting real Neron-Deck spec
const initialState: DeckLayout | null = null;

export const useDeckStore = create<DeckStore>((set) => ({
  layout: initialState,
  setLayout: (layout) => set({ layout }),
  addPanel: (panel) =>
    set((state) => (state.layout ? { layout: addPanel(state.layout, panel) } : state)),
  removePanel: (panelId) =>
    set((state) => (state.layout ? { layout: removePanel(state.layout, panelId) } : state)),
  movePanel: (panelId, toIndex) =>
    set((state) => (state.layout ? { layout: movePanel(state.layout, panelId, toIndex) } : state)),
  reset: () => set({ layout: initialState }),
}));
