/** What a market can choose about this widget. */
export interface NewThisMonthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_THIS_MONTH_DEFAULTS: NewThisMonthOptions = {
  title: 'New in the library',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewThisMonthOptions(
  options: Partial<NewThisMonthOptions> = {},
): NewThisMonthOptions {
  const chosen = { ...NEW_THIS_MONTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
