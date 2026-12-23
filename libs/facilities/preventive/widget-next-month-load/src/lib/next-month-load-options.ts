/** What a market can choose about this widget. */
export interface NextMonthLoadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_MONTH_LOAD_DEFAULTS: NextMonthLoadOptions = {
  title: 'Equipment by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextMonthLoadOptions(
  options: Partial<NextMonthLoadOptions> = {},
): NextMonthLoadOptions {
  const chosen = { ...NEXT_MONTH_LOAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
