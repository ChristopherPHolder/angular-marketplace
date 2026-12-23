/** What a market can choose about this widget. */
export interface ClosingThisMonthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLOSING_THIS_MONTH_DEFAULTS: ClosingThisMonthOptions = {
  title: 'Closing soon',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClosingThisMonthOptions(
  options: Partial<ClosingThisMonthOptions> = {},
): ClosingThisMonthOptions {
  const chosen = { ...CLOSING_THIS_MONTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
