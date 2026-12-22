/** What a market can choose about this widget. */
export interface VoucherBannerOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const VOUCHER_BANNER_DEFAULTS: VoucherBannerOptions = {
  title: 'Ten percent off your first order',
  text: 'Use the code HELLO10 at the checkout.',
  link: 'All codes',
  path: 'purchase/vouchers',
  canClose: true,
};

/** Fills the gaps. */
export function readVoucherBannerOptions(
  options: Partial<VoucherBannerOptions> = {},
): VoucherBannerOptions {
  return { ...VOUCHER_BANNER_DEFAULTS, ...options };
}
