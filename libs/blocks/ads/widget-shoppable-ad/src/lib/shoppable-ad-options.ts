/** What a market can choose about this widget. */
export interface ShoppableAdOptions {
  readonly placement: 'home' | 'search-results' | 'listing-page';
  readonly position: number;
}

export const SHOPPABLE_AD_DEFAULTS: ShoppableAdOptions = {
  placement: 'home',
  position: 1,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readShoppableAdOptions(
  options: Partial<ShoppableAdOptions> = {},
): ShoppableAdOptions {
  const chosen = { ...SHOPPABLE_AD_DEFAULTS, ...options };
  return {
    ...chosen,
    position: Math.min(12, Math.max(1, chosen.position)),
  };
}
