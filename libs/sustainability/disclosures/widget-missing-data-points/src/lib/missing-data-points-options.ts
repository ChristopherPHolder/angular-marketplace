/** What a market can choose about this widget. */
export interface MissingDataPointsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_DATA_POINTS_DEFAULTS: MissingDataPointsOptions = {
  title: 'Data points missing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingDataPointsOptions(
  options: Partial<MissingDataPointsOptions> = {},
): MissingDataPointsOptions {
  const chosen = { ...MISSING_DATA_POINTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
