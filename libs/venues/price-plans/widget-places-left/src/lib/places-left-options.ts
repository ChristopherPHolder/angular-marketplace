/** What a market can choose about this widget. */
export interface PlacesLeftOptions {
  readonly title: string;
  /** No more than this many events. */
  readonly count: number;
}

export function readPlacesLeftOptions(
  options: Partial<PlacesLeftOptions> = {},
): PlacesLeftOptions {
  return { title: 'Places left', count: 4, ...options };
}
