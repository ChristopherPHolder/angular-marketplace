/** What a market can choose about this widget. */
export interface StickyBannerOptions {
  readonly label: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STICKY_BANNER_DEFAULTS: StickyBannerOptions = {
  label: 'Have a look',
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStickyBannerOptions(
  options: Partial<StickyBannerOptions> = {},
): StickyBannerOptions {
  return { ...STICKY_BANNER_DEFAULTS, ...options };
}
