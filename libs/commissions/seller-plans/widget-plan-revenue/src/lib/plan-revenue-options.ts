/** What a market can choose about this widget. */
export interface PlanRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PLAN_REVENUE_DEFAULTS: PlanRevenueOptions = {
  title: 'Revenue by plan',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPlanRevenueOptions(
  options: Partial<PlanRevenueOptions> = {},
): PlanRevenueOptions {
  const chosen = { ...PLAN_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
