/** What a market can choose about this widget. */
export interface YearToDateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const YEAR_TO_DATE_DEFAULTS: YearToDateOptions = {
  title: 'Weight shipped',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readYearToDateOptions(
  options: Partial<YearToDateOptions> = {},
): YearToDateOptions {
  const chosen = { ...YEAR_TO_DATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
