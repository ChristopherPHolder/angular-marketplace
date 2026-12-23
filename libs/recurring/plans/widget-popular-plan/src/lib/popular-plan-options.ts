/** What a market can choose about this widget. */
export interface PopularPlanOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_PLAN_DEFAULTS: PopularPlanOptions = {
  title: 'Popular plans',
  count: 3,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPopularPlanOptions(
  options: Partial<PopularPlanOptions> = {},
): PopularPlanOptions {
  const chosen = { ...POPULAR_PLAN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
