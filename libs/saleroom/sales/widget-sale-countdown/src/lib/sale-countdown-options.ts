/** What a market can choose about this widget. */
export interface SaleCountdownOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SALE_COUNTDOWN_DEFAULTS: SaleCountdownOptions = {
  title: 'The sale starts in',
  link: 'See the sale',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSaleCountdownOptions(
  options: Partial<SaleCountdownOptions> = {},
): SaleCountdownOptions {
  return { ...SALE_COUNTDOWN_DEFAULTS, ...options };
}
