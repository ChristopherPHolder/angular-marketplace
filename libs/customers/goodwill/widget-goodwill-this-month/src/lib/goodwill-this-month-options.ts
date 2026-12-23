/** What a market can choose about this widget. */
export interface GoodwillThisMonthOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GOODWILL_THIS_MONTH_DEFAULTS: GoodwillThisMonthOptions = {
  title: 'Goodwill given',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readGoodwillThisMonthOptions(
  options: Partial<GoodwillThisMonthOptions> = {},
): GoodwillThisMonthOptions {
  return { ...GOODWILL_THIS_MONTH_DEFAULTS, ...options };
}
