// TODO: replace with real Neron-Deck spec

import type { Stack, Card } from '@/neron-deck/types';

export function pushToStack(stack: Stack, card: Card): Stack {
  // TODO: replace with real Neron-Deck spec
  return { ...stack, cards: [...stack.cards, card] };
}

export function popFromStack(stack: Stack): { stack: Stack; card: Card | null } {
  // TODO: replace with real Neron-Deck spec
  const card = stack.cards[stack.cards.length - 1] ?? null;
  return {
    stack: card ? { ...stack, cards: stack.cards.slice(0, -1) } : stack,
    card,
  };
}
