/** What a market can choose about this widget. */
export interface LiveSaleOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIVE_SALE_DEFAULTS: LiveSaleOptions = {
  title: 'Under the hammer',
  link: 'See the lot',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLiveSaleOptions(
  options: Partial<LiveSaleOptions> = {},
): LiveSaleOptions {
  return { ...LIVE_SALE_DEFAULTS, ...options };
}
