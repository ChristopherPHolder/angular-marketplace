/** What a market can choose about this widget. */
export interface BestStoresOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_STORES_DEFAULTS: BestStoresOptions = {
  title: 'Stores compared',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBestStoresOptions(
  options: Partial<BestStoresOptions> = {},
): BestStoresOptions {
  return { ...BEST_STORES_DEFAULTS, ...options };
}
