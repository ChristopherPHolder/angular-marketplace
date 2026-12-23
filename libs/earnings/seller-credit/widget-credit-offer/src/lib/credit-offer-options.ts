/** What a market can choose about this widget. */
export interface CreditOfferOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const CREDIT_OFFER_DEFAULTS: CreditOfferOptions = {
  title: 'Money for your next stock',
  text: 'Get an advance now and pay it back from what you sell.',
  link: 'See the offer',
  path: 'earnings/seller-credit',
  canClose: true,
};

/** Fills the gaps. */
export function readCreditOfferOptions(
  options: Partial<CreditOfferOptions> = {},
): CreditOfferOptions {
  return { ...CREDIT_OFFER_DEFAULTS, ...options };
}
