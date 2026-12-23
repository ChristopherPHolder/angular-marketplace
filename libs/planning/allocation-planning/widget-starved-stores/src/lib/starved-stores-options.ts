/** What a market can choose about this widget. */
export interface StarvedStoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STARVED_STORES_DEFAULTS: StarvedStoresOptions = {
  title: 'Starved of stock',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStarvedStoresOptions(
  options: Partial<StarvedStoresOptions> = {},
): StarvedStoresOptions {
  const chosen = { ...STARVED_STORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
