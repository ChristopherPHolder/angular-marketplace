/** What a market can choose about this widget. */
export interface ThisMonthSBoxOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const THIS_MONTH_SBOX_DEFAULTS: ThisMonthSBoxOptions = {
  title: 'In this month’s box',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readThisMonthSBoxOptions(
  options: Partial<ThisMonthSBoxOptions> = {},
): ThisMonthSBoxOptions {
  const chosen = { ...THIS_MONTH_SBOX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
