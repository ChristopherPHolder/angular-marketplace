/** What a market can choose about this widget. */
export interface PriceBoxOptions {
  /** Answers that stand below the price, by their name in the catalog. */
  readonly attributes: readonly string[];
  /** Says in words which currency it is, where the market has several. */
  readonly currency: boolean;
  /** Says where it is, as its seller wrote it. */
  readonly place: boolean;
}

export const PRICE_BOX_DEFAULTS: PriceBoxOptions = {
  attributes: [],
  currency: true,
  place: true,
};

/** Fills the gaps. */
export function readPriceBoxOptions(
  options: Partial<PriceBoxOptions> = {},
): PriceBoxOptions {
  return { ...PRICE_BOX_DEFAULTS, ...options };
}
