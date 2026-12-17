// TODO: replace with real Neron-Deck spec

import { create } from 'zustand';
import type { Card, GameState } from '@/neron-deck/types';
import { shuffleDeck } from '@/neron-deck/deck/Shuffle';
import { draw } from '@/neron-deck/deck/Draw';

interface DeckStore extends GameState {
  setDeck: (cards: Card[]) => void;
  shuffle: () => void;
  drawCard: () => void;
  reset: () => void;
}

// Placeholder state — awaiting real Neron-Deck spec
const initialState: GameState = {
  deck: null,
  stacks: [],
  drawn: [],
};

export const useDeckStore = create<DeckStore>((set) => ({
  ...initialState,
  setDeck: (cards) =>
    set({
      deck: { id: 'placeholder', name: 'Platzhalter-Deck', cards },
      drawn: [],
    }),
  shuffle: () =>
    set((state) =>
      state.deck ? { deck: { ...state.deck, cards: shuffleDeck(state.deck.cards) }, drawn: [] } : state
    ),
  drawCard: () =>
    set((state) => {
      if (!state.deck || state.deck.cards.length === 0) return state;
      const result = draw(state.deck.cards, 1);
      return {
        deck: { ...state.deck, cards: result.remaining },
        drawn: [...state.drawn, ...result.drawn],
      };
    }),
  reset: () => set({ ...initialState }),
}));
