// TODO: replace with real Neron-Deck spec

import type { Card, Deck, Stack } from '@/neron-deck/types';

export function createDeck(id: string, name: string, cards: Card[]): Deck {
  // TODO: replace with real Neron-Deck spec
  return { id, name, cards };
}

export function cardCount(deck: Deck | null): number {
  return deck?.cards.length ?? 0;
}

export function createStack(id: string, label: string, cards: Card[] = []): Stack {
  // TODO: replace with real Neron-Deck spec
  return { id, label, cards };
}
