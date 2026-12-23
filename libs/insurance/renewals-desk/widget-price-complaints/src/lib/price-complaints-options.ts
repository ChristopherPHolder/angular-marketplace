/** What a market can choose about this widget. */
export interface PriceComplaintsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_COMPLAINTS_DEFAULTS: PriceComplaintsOptions = {
  title: 'Price questions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPriceComplaintsOptions(
  options: Partial<PriceComplaintsOptions> = {},
): PriceComplaintsOptions {
  const chosen = { ...PRICE_COMPLAINTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
