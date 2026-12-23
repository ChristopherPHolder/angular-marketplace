/** What a market can choose about this widget. */
export interface PlanUsageOptions {
  readonly title: string;
}

export const PLAN_USAGE_DEFAULTS: PlanUsageOptions = {
  title: 'Your plan',
};

/** Fills the gaps. */
export function readPlanUsageOptions(
  options: Partial<PlanUsageOptions> = {},
): PlanUsageOptions {
  return { ...PLAN_USAGE_DEFAULTS, ...options };
}
