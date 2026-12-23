/** One line in the studio. */
export interface DifferenceTodayFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface DifferenceTodayOptions {
  readonly title: string;
  readonly facts: readonly DifferenceTodayFact[];
}

export const DIFFERENCE_TODAY_DEFAULTS: DifferenceTodayOptions = {
  title: 'Difference today',
  facts: [
    {
      name: 'Bank says',
      value: '€412,806',
      note: 'Statement of this morning',
    },
    {
      name: 'Books say',
      value: '€412,551',
      note: 'Posted entries',
    },
    {
      name: 'Difference',
      value: '€255',
      note: 'Three lines to match',
    },
  ],
};

/** Fills the gaps. */
export function readDifferenceTodayOptions(
  options: Partial<DifferenceTodayOptions> = {},
): DifferenceTodayOptions {
  return { ...DIFFERENCE_TODAY_DEFAULTS, ...options };
}
