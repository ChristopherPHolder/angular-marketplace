/** What a market can choose about this widget. */
export interface SavingsThisYearOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVINGS_THIS_YEAR_DEFAULTS: SavingsThisYearOptions = {
  title: 'Savings from contracts',
  target: 500000,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSavingsThisYearOptions(
  options: Partial<SavingsThisYearOptions> = {},
): SavingsThisYearOptions {
  const chosen = { ...SAVINGS_THIS_YEAR_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(5000000, Math.max(1, chosen.target)),
  };
}
