/** What a market can choose about this widget. */
export interface BundleSavingsOptions {
  readonly title: string;
  readonly single: number;
  readonly bundle: number;
}

export const BUNDLE_SAVINGS_DEFAULTS: BundleSavingsOptions = {
  title: 'Bundle savings',
  single: 500,
  bundle: 430,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBundleSavingsOptions(
  options: Partial<BundleSavingsOptions> = {},
): BundleSavingsOptions {
  const chosen = { ...BUNDLE_SAVINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    single: Math.min(100000, Math.max(1, chosen.single)),
    bundle: Math.min(100000, Math.max(1, chosen.bundle)),
  };
}
