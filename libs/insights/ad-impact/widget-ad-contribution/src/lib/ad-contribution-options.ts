/** What a market can choose about this widget. */
export interface AdContributionOptions {
  readonly title: string;
  readonly metric: 'ad-orders' | 'ad-spend';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const AD_CONTRIBUTION_DEFAULTS: AdContributionOptions = {
  title: 'What your ads bring in',
  metric: 'ad-orders',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readAdContributionOptions(
  options: Partial<AdContributionOptions> = {},
): AdContributionOptions {
  return { ...AD_CONTRIBUTION_DEFAULTS, ...options };
}
