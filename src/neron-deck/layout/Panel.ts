// TODO: replace with real Neron-Deck spec

import type { Panel, WidgetKind } from '@/neron-deck/types';

export function createPanel(
  id: string,
  title: string,
  widget: WidgetKind,
  route: string | null = null,
  span: Panel['span'] = 1
): Panel {
  // TODO: replace with real Neron-Deck spec
  return { id, title, widget, route, span };
}
