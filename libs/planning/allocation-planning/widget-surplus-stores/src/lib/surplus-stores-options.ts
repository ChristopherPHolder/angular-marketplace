/** What a market can choose about this widget. */
export interface SurplusStoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SURPLUS_STORES_DEFAULTS: SurplusStoresOptions = {
  title: 'Surplus to move',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSurplusStoresOptions(
  options: Partial<SurplusStoresOptions> = {},
): SurplusStoresOptions {
  const chosen = { ...SURPLUS_STORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
