/** What a market can choose about this widget. */
export interface NativeAdOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly position: number;
}

export const NATIVE_AD_DEFAULTS: NativeAdOptions = {
  placement: 'search-results',
  position: 1,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNativeAdOptions(
  options: Partial<NativeAdOptions> = {},
): NativeAdOptions {
  const chosen = { ...NATIVE_AD_DEFAULTS, ...options };
  return {
    ...chosen,
    position: Math.min(12, Math.max(1, chosen.position)),
  };
}
