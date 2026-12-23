/** What a market can choose about this widget. */
export interface DiscountEarnedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISCOUNT_EARNED_DEFAULTS: DiscountEarnedOptions = {
  title: 'Discounts by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDiscountEarnedOptions(
  options: Partial<DiscountEarnedOptions> = {},
): DiscountEarnedOptions {
  const chosen = { ...DISCOUNT_EARNED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
