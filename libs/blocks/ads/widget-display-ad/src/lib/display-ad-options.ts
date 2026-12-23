/** What a market can choose about this widget. */
export interface DisplayAdOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly position: number;
  readonly size: 'wide' | 'box' | 'tall';
  readonly label: string;
}

export const DISPLAY_AD_DEFAULTS: DisplayAdOptions = {
  placement: 'home',
  position: 1,
  size: 'wide',
  label: 'Have a look',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDisplayAdOptions(
  options: Partial<DisplayAdOptions> = {},
): DisplayAdOptions {
  const chosen = { ...DISPLAY_AD_DEFAULTS, ...options };
  return {
    ...chosen,
    position: Math.min(12, Math.max(1, chosen.position)),
  };
}
