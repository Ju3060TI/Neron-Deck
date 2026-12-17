// TODO: replace with real Neron-Deck spec

/** Widget slots known to the existing Neron-Deck app. */
export type WidgetKind = 'vault' | 'agents' | 'chat' | 'games' | 'custom';

export interface Panel {
  id: string;
  title: string;
  widget: WidgetKind;
  /** Route of the existing feature this panel links to ('custom' = none yet). */
  route: string | null;
  /** Grid width in columns (1–4). Real layout semantics unknown. */
  span: 1 | 2 | 3 | 4;
  // TODO: replace with real Neron-Deck spec — real panel fields unknown
}

/** A Deck is a layout container of panels (a dashboard), NOT a card deck. */
export interface DeckLayout {
  id: string;
  name: string;
  panels: Panel[];
  // TODO: replace with real Neron-Deck spec — e.g. columns, theme, persistence
}
