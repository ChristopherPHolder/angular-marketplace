/** What a market can choose about this widget. */
export interface StaleStoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_STORES_DEFAULTS: StaleStoresOptions = {
  title: 'Quiet brands',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStaleStoresOptions(
  options: Partial<StaleStoresOptions> = {},
): StaleStoresOptions {
  const chosen = { ...STALE_STORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
