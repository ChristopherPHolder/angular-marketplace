/** What a market can choose about this widget. */
export interface MapOptions {
  readonly title: string;
  readonly radius: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MAP_DEFAULTS: MapOptions = {
  title: 'Where it is',
  radius: 500,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMapOptions(options: Partial<MapOptions> = {}): MapOptions {
  const chosen = { ...MAP_DEFAULTS, ...options };
  return {
    ...chosen,
    radius: Math.min(5000, Math.max(50, chosen.radius)),
  };
}
