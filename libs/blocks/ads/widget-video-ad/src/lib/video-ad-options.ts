/** What a market can choose about this widget. */
export interface VideoAdOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly label: string;
}

export const VIDEO_AD_DEFAULTS: VideoAdOptions = {
  placement: 'home',
  label: 'Have a look',
};

/** Fills the gaps. */
export function readVideoAdOptions(
  options: Partial<VideoAdOptions> = {},
): VideoAdOptions {
  return { ...VIDEO_AD_DEFAULTS, ...options };
}
