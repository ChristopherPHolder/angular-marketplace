/** What a market can choose about this widget. */
export interface FreeShippingGapOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const FREE_SHIPPING_GAP_DEFAULTS: FreeShippingGapOptions = {
  title: 'Free shipping',
  text: 'Check where the line for free delivery lies.',
  link: 'Review options',
  path: 'shipping-desk/checkout-options',
  canClose: true,
};

/** Fills the gaps. */
export function readFreeShippingGapOptions(
  options: Partial<FreeShippingGapOptions> = {},
): FreeShippingGapOptions {
  return { ...FREE_SHIPPING_GAP_DEFAULTS, ...options };
}
