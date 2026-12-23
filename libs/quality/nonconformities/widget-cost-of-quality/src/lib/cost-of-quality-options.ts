/** What a market can choose about this widget. */
export interface CostOfQualityOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_OF_QUALITY_DEFAULTS: CostOfQualityOptions = {
  title: 'Stock value by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostOfQualityOptions(
  options: Partial<CostOfQualityOptions> = {},
): CostOfQualityOptions {
  const chosen = { ...COST_OF_QUALITY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
