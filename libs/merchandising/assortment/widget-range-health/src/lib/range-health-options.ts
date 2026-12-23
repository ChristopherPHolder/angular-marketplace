/** What a market can choose about this widget. */
export interface RangeHealthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RANGE_HEALTH_DEFAULTS: RangeHealthOptions = {
  title: 'Health of the range',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRangeHealthOptions(
  options: Partial<RangeHealthOptions> = {},
): RangeHealthOptions {
  const chosen = { ...RANGE_HEALTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
