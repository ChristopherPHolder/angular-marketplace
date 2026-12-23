/** What a market can choose about this widget. */
export interface OnSiteNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ON_SITE_NOW_DEFAULTS: OnSiteNowOptions = {
  title: 'Contractors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOnSiteNowOptions(
  options: Partial<OnSiteNowOptions> = {},
): OnSiteNowOptions {
  const chosen = { ...ON_SITE_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
