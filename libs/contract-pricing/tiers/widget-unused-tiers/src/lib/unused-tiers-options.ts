/** What a market can choose about this widget. */
export interface UnusedTiersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSED_TIERS_DEFAULTS: UnusedTiersOptions = {
  title: 'Lists nobody uses',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusedTiersOptions(
  options: Partial<UnusedTiersOptions> = {},
): UnusedTiersOptions {
  const chosen = { ...UNUSED_TIERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
