/** What a market can choose about this widget. */
export interface VendorDisputesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VENDOR_DISPUTES_DEFAULTS: VendorDisputesOptions = {
  title: 'Disputed suppliers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVendorDisputesOptions(
  options: Partial<VendorDisputesOptions> = {},
): VendorDisputesOptions {
  const chosen = { ...VENDOR_DISPUTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
