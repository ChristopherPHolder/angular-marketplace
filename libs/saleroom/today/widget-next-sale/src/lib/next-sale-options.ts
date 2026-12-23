/** What a market can choose about this widget. */
export interface NextSaleOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_SALE_DEFAULTS: NextSaleOptions = {
  title: 'Next sale',
  link: 'See the sale',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextSaleOptions(
  options: Partial<NextSaleOptions> = {},
): NextSaleOptions {
  return { ...NEXT_SALE_DEFAULTS, ...options };
}
