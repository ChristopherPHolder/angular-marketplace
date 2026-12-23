/** What a market can choose about this widget. */
export interface DashboardCardOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const DASHBOARD_CARD_DEFAULTS: DashboardCardOptions = {
  title: 'Revenue',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readDashboardCardOptions(
  options: Partial<DashboardCardOptions> = {},
): DashboardCardOptions {
  return { ...DASHBOARD_CARD_DEFAULTS, ...options };
}
