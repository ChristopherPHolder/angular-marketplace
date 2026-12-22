/** What a market can choose about this widget. */
export interface OfferStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OFFER_STATUS_DEFAULTS: OfferStatusOptions = {
  title: 'Your offer',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readOfferStatusOptions(
  options: Partial<OfferStatusOptions> = {},
): OfferStatusOptions {
  return { ...OFFER_STATUS_DEFAULTS, ...options };
}
