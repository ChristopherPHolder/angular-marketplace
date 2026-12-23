/** What a market can choose about this widget. */
export interface DiscountDeadlinesOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISCOUNT_DEADLINES_DEFAULTS: DiscountDeadlinesOptions = {
  title: 'Next discount deadline',
  link: 'Open the bill',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDiscountDeadlinesOptions(
  options: Partial<DiscountDeadlinesOptions> = {},
): DiscountDeadlinesOptions {
  return { ...DISCOUNT_DEADLINES_DEFAULTS, ...options };
}
