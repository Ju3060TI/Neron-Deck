// TODO: replace with real Neron-Deck spec

export interface Card {
  id: string;
  title: string;
  description: string | null;
  // TODO: replace with real Neron-Deck spec — real card fields unknown
}

export interface Deck {
  id: string;
  name: string;
  cards: Card[];
  // TODO: replace with real Neron-Deck spec — real deck fields unknown
}

export interface Stack {
  id: string;
  label: string;
  cards: Card[];
  // TODO: replace with real Neron-Deck spec — e.g. draw pile, discard pile
}

export interface GameState {
  deck: Deck | null;
  stacks: Stack[];
  drawn: Card[];
  // TODO: replace with real Neron-Deck spec — real game state shape unknown
}
