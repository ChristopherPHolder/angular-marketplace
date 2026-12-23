/** What a market can choose about this widget. */
export interface ProviderRatingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROVIDER_RATINGS_DEFAULTS: ProviderRatingsOptions = {
  title: 'Providers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readProviderRatingsOptions(
  options: Partial<ProviderRatingsOptions> = {},
): ProviderRatingsOptions {
  const chosen = { ...PROVIDER_RATINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
