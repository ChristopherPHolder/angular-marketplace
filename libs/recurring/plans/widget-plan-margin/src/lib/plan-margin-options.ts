/** What a market can choose about this widget. */
export interface PlanMarginOptions {
  readonly title: string;
  readonly price: number;
  readonly cost: number;
  readonly members: number;
}

export const PLAN_MARGIN_DEFAULTS: PlanMarginOptions = {
  title: 'Margin of a plan',
  price: 20,
  cost: 8,
  members: 100,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPlanMarginOptions(
  options: Partial<PlanMarginOptions> = {},
): PlanMarginOptions {
  const chosen = { ...PLAN_MARGIN_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(10000, Math.max(1, chosen.price)),
    cost: Math.min(10000, Math.max(0, chosen.cost)),
    members: Math.min(100000, Math.max(1, chosen.members)),
  };
}
