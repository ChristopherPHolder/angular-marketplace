/** What a market can choose about this widget. */
export interface FeaturedAppsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEATURED_APPS_DEFAULTS: FeaturedAppsOptions = {
  title: 'Featured apps',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeaturedAppsOptions(
  options: Partial<FeaturedAppsOptions> = {},
): FeaturedAppsOptions {
  const chosen = { ...FEATURED_APPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
