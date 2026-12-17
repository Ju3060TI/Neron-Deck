// TODO: replace with real Neron-Deck spec

import type { Card } from '@/neron-deck/types';

export function shuffle<T>(items: T[]): T[] {
  // Fisher–Yates — placeholder implementation
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleDeck(cards: Card[]): Card[] {
  // TODO: replace with real Neron-Deck spec
  return shuffle(cards);
}
