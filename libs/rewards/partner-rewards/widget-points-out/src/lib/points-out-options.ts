/** What a market can choose about this widget. */
export interface PointsOutOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POINTS_OUT_DEFAULTS: PointsOutOptions = {
  title: 'Rewards of partners',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPointsOutOptions(
  options: Partial<PointsOutOptions> = {},
): PointsOutOptions {
  const chosen = { ...POINTS_OUT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
