/** What a market can choose about this widget. */
export interface DiscountAskedOptions {
  readonly title: string;
  readonly total: number;
  readonly discount: number;
}

export const DISCOUNT_ASKED_DEFAULTS: DiscountAskedOptions = {
  title: 'What a discount costs',
  total: 1000,
  discount: 8,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDiscountAskedOptions(
  options: Partial<DiscountAskedOptions> = {},
): DiscountAskedOptions {
  const chosen = { ...DISCOUNT_ASKED_DEFAULTS, ...options };
  return {
    ...chosen,
    total: Math.min(1000000, Math.max(1, chosen.total)),
    discount: Math.min(60, Math.max(0, chosen.discount)),
  };
}
