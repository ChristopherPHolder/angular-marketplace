/** What a market can choose about this widget. */
export interface ConsentBannerOptions {
  readonly title: string;
  readonly text: string;
  /** Along the bottom, or a card in the corner on a wide screen. */
  readonly place: 'bar' | 'corner';
}

export const CONSENT_BANNER_DEFAULTS: ConsentBannerOptions = {
  title: 'May we learn from your visit?',
  text: 'It works either way. You can change your mind at any time.',
  place: 'corner',
};

/** Fills the gaps. */
export function readConsentBannerOptions(
  options: Partial<ConsentBannerOptions> = {},
): ConsentBannerOptions {
  return { ...CONSENT_BANNER_DEFAULTS, ...options };
}
