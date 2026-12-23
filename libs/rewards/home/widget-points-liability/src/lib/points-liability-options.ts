/** What a market can choose about this widget. */
export interface PointsLiabilityOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POINTS_LIABILITY_DEFAULTS: PointsLiabilityOptions = {
  title: 'Points at stake',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPointsLiabilityOptions(
  options: Partial<PointsLiabilityOptions> = {},
): PointsLiabilityOptions {
  const chosen = { ...POINTS_LIABILITY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
