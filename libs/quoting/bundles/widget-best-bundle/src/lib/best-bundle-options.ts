/** What a market can choose about this widget. */
export interface BestBundleOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_BUNDLE_DEFAULTS: BestBundleOptions = {
  title: 'Best bundle offers',
  count: 3,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBestBundleOptions(
  options: Partial<BestBundleOptions> = {},
): BestBundleOptions {
  const chosen = { ...BEST_BUNDLE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
