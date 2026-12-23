/** What a market can choose about this widget. */
export interface CouponsUsedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COUPONS_USED_DEFAULTS: CouponsUsedOptions = {
  title: 'Coupons',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCouponsUsedOptions(
  options: Partial<CouponsUsedOptions> = {},
): CouponsUsedOptions {
  const chosen = { ...COUPONS_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
