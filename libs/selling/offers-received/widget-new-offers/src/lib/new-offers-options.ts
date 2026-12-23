/** What a market can choose about this widget. */
export interface NewOffersOptions {
  readonly title: string;
  readonly most: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_OFFERS_DEFAULTS: NewOffersOptions = {
  title: 'Offers to answer',
  most: 3,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNewOffersOptions(
  options: Partial<NewOffersOptions> = {},
): NewOffersOptions {
  return { ...NEW_OFFERS_DEFAULTS, ...options };
}
