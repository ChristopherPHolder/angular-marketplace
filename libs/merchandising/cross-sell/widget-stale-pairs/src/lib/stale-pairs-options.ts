/** What a market can choose about this widget. */
export interface StalePairsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_PAIRS_DEFAULTS: StalePairsOptions = {
  title: 'Stale pairs',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStalePairsOptions(
  options: Partial<StalePairsOptions> = {},
): StalePairsOptions {
  const chosen = { ...STALE_PAIRS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
