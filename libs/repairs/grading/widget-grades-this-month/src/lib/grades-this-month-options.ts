/** What a market can choose about this widget. */
export interface GradesThisMonthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GRADES_THIS_MONTH_DEFAULTS: GradesThisMonthOptions = {
  title: 'Grades this month',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGradesThisMonthOptions(
  options: Partial<GradesThisMonthOptions> = {},
): GradesThisMonthOptions {
  const chosen = { ...GRADES_THIS_MONTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
