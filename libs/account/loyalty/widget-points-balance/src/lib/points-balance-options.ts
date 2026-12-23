/** What a market can choose about this widget. */
export interface PointsBalanceOptions {
  /** A line for a header, or a card with the way to the next level. */
  readonly look: 'line' | 'card';
}

export const POINTS_BALANCE_DEFAULTS: PointsBalanceOptions = { look: 'card' };

/** Fills the gaps. */
export function readPointsBalanceOptions(
  options: Partial<PointsBalanceOptions> = {},
): PointsBalanceOptions {
  return { ...POINTS_BALANCE_DEFAULTS, ...options };
}
