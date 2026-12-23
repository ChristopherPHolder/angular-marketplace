/** What a market can choose about this widget. */
export interface ColdItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COLD_ITEMS_DEFAULTS: ColdItemsOptions = {
  title: 'Cold items',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readColdItemsOptions(
  options: Partial<ColdItemsOptions> = {},
): ColdItemsOptions {
  const chosen = { ...COLD_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
