/** What a market can choose about this widget. */
export interface ExpressCheckoutOptions {
  readonly title: string;
  readonly text: string;
}

export const EXPRESS_CHECKOUT_DEFAULTS: ExpressCheckoutOptions = {
  title: 'Buy it now',
  text: 'With the card or wallet you used last. You check everything before you pay.',
};

/** Fills the gaps. */
export function readExpressCheckoutOptions(
  options: Partial<ExpressCheckoutOptions> = {},
): ExpressCheckoutOptions {
  return { ...EXPRESS_CHECKOUT_DEFAULTS, ...options };
}
