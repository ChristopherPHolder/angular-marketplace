/** What a market can choose about this widget. */
export interface VendorRatingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VENDOR_RATING_DEFAULTS: VendorRatingOptions = {
  title: 'Vendors on projects',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVendorRatingOptions(
  options: Partial<VendorRatingOptions> = {},
): VendorRatingOptions {
  const chosen = { ...VENDOR_RATING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
