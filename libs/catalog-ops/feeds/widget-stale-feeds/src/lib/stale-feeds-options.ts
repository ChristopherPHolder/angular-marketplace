/** What a market can choose about this widget. */
export interface StaleFeedsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_FEEDS_DEFAULTS: StaleFeedsOptions = {
  title: 'Stale feeds',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStaleFeedsOptions(
  options: Partial<StaleFeedsOptions> = {},
): StaleFeedsOptions {
  const chosen = { ...STALE_FEEDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
