/** What a market can choose about this widget. */
export interface PointsInOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POINTS_IN_DEFAULTS: PointsInOptions = {
  title: 'Points from partners',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPointsInOptions(
  options: Partial<PointsInOptions> = {},
): PointsInOptions {
  return { ...POINTS_IN_DEFAULTS, ...options };
}
