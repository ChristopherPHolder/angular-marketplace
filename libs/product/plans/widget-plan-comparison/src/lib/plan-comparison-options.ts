/** One line in the studio. */
export interface PlanComparisonPlan {
  readonly name: string;
  readonly price: number;
  readonly text: string;
  readonly includes: string;
}

/** What a market can choose about this widget. */
export interface PlanComparisonOptions {
  readonly title: string;
  readonly plans: readonly PlanComparisonPlan[];
}

export const PLAN_COMPARISON_DEFAULTS: PlanComparisonOptions = {
  title: 'Choose a plan',
  plans: [
    {
      name: 'Light',
      price: 9,
      text: 'For trying it out',
      includes: 'One person; Help by message',
    },
    {
      name: 'Standard',
      price: 19,
      text: 'For most people',
      includes: 'Three people; Help by phone; Updates',
    },
    {
      name: 'Full',
      price: 39,
      text: 'For teams',
      includes: 'Everybody; Help the same day; Training',
    },
  ],
};

/** Fills the gaps. */
export function readPlanComparisonOptions(
  options: Partial<PlanComparisonOptions> = {},
): PlanComparisonOptions {
  return { ...PLAN_COMPARISON_DEFAULTS, ...options };
}
