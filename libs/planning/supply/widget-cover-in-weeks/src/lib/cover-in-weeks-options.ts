/** What a market can choose about this widget. */
export interface CoverInWeeksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVER_IN_WEEKS_DEFAULTS: CoverInWeeksOptions = {
  title: 'Order value by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCoverInWeeksOptions(
  options: Partial<CoverInWeeksOptions> = {},
): CoverInWeeksOptions {
  const chosen = { ...COVER_IN_WEEKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
