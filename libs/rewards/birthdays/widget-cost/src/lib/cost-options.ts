/** What a market can choose about this widget. */
export interface CostOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_DEFAULTS: CostOptions = {
  title: 'Cost of greetings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostOptions(
  options: Partial<CostOptions> = {},
): CostOptions {
  const chosen = { ...COST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
