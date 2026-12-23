/** What a market can choose about this widget. */
export interface CostOfPointsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_OF_POINTS_DEFAULTS: CostOfPointsOptions = {
  title: 'Price in points',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCostOfPointsOptions(
  options: Partial<CostOfPointsOptions> = {},
): CostOfPointsOptions {
  return { ...COST_OF_POINTS_DEFAULTS, ...options };
}
