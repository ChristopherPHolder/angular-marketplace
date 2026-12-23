/** What a market can choose about this widget. */
export interface BenefitCostOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BENEFIT_COST_DEFAULTS: BenefitCostOptions = {
  title: 'Benefit cost',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBenefitCostOptions(
  options: Partial<BenefitCostOptions> = {},
): BenefitCostOptions {
  const chosen = { ...BENEFIT_COST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
