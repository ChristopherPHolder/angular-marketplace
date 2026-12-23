/** What a market can choose about this widget. */
export interface CostThisMonthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_THIS_MONTH_DEFAULTS: CostThisMonthOptions = {
  title: 'Cost by offer type',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostThisMonthOptions(
  options: Partial<CostThisMonthOptions> = {},
): CostThisMonthOptions {
  const chosen = { ...COST_THIS_MONTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
