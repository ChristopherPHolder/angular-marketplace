/** What a market can choose about this widget. */
export interface MyDashboardOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_DASHBOARD_DEFAULTS: MyDashboardOptions = {
  title: 'On my dashboard',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyDashboardOptions(
  options: Partial<MyDashboardOptions> = {},
): MyDashboardOptions {
  const chosen = { ...MY_DASHBOARD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
