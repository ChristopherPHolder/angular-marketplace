/** What a plan costs. Amounts are in the market's currency. */
export interface PlanPrice {
  /** Every month, for whoever pays monthly. */
  readonly monthly: number;
  /** Every month, for whoever pays a year at once. Missing means the same. */
  readonly yearly?: number;
  /** Of every sale. */
  readonly percent: number;
  /** For every sale, on top of the percentage. */
  readonly perSale?: number;
}

/** What somebody sells in a month. */
export interface Selling {
  readonly sales: number;
  /** What one of them costs, on average. */
  readonly average: number;
  readonly paysYearly: boolean;
}

/** What all of it costs in a month: the plan and its part of every sale. */
export function monthlyCost(
  plan: PlanPrice,
  { sales, average, paysYearly }: Selling,
): number {
  return basePrice(plan, paysYearly) + sales * costOfSale(plan, average);
}

export function basePrice(
  { monthly, yearly = monthly }: PlanPrice,
  paysYearly: boolean,
): number {
  return paysYearly ? yearly : monthly;
}

/** The first one wins when two cost the same: it is the smaller plan. */
export function cheapestPlan<Plan extends PlanPrice>(
  plans: readonly Plan[],
  selling: Selling,
): Plan | undefined {
  return plans.reduce<Plan | undefined>(
    (best, plan) =>
      best && monthlyCost(best, selling) <= monthlyCost(plan, selling)
        ? best
        : plan,
    undefined,
  );
}

/**
 * From how many sales a month a larger plan costs less than this one. Nothing
 * when it never does.
 */
export function salesUntilCheaper(
  plan: PlanPrice,
  larger: PlanPrice,
  { average, paysYearly }: Omit<Selling, 'sales'>,
): number | undefined {
  const more = basePrice(larger, paysYearly) - basePrice(plan, paysYearly);
  const saved = costOfSale(plan, average) - costOfSale(larger, average);
  if (saved <= 0) return undefined;
  return Math.max(0, Math.floor(more / saved) + 1);
}

function costOfSale({ percent, perSale = 0 }: PlanPrice, price: number) {
  return (price * percent) / 100 + perSale;
}
