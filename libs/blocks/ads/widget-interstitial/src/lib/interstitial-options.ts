/** What a market can choose about this widget. */
export interface InterstitialOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly position: number;
  readonly seconds: number;
  readonly days: number;
  readonly label: string;
}

export const INTERSTITIAL_DEFAULTS: InterstitialOptions = {
  placement: 'home',
  position: 1,
  seconds: 8,
  days: 7,
  label: 'Have a look',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInterstitialOptions(
  options: Partial<InterstitialOptions> = {},
): InterstitialOptions {
  const chosen = { ...INTERSTITIAL_DEFAULTS, ...options };
  return {
    ...chosen,
    position: Math.min(12, Math.max(1, chosen.position)),
    seconds: Math.min(120, Math.max(3, chosen.seconds)),
    days: Math.min(60, Math.max(1, chosen.days)),
  };
}
