/** What a market can choose about this widget. */
export interface CostAddedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_ADDED_DEFAULTS: CostAddedOptions = {
  title: 'Budget by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostAddedOptions(
  options: Partial<CostAddedOptions> = {},
): CostAddedOptions {
  const chosen = { ...COST_ADDED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
