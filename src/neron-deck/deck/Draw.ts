// TODO: replace with real Neron-Deck spec

import type { Card } from '@/neron-deck/types';

export function draw(cards: Card[], count: number): { drawn: Card[]; remaining: Card[] } {
  // TODO: replace with real Neron-Deck spec
  const drawn = cards.slice(0, count);
  return { drawn, remaining: cards.slice(count) };
}
