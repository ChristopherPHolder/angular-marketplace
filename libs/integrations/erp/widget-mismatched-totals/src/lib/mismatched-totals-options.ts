/** One line in the studio. */
export interface MismatchedTotalsFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface MismatchedTotalsOptions {
  readonly title: string;
  readonly facts: readonly MismatchedTotalsFact[];
}

export const MISMATCHED_TOTALS_DEFAULTS: MismatchedTotalsOptions = {
  title: 'Totals that differ',
  facts: [
    {
      name: 'Orders compared',
      value: '1,842',
      note: 'Since midnight',
    },
    {
      name: 'Totals that differ',
      value: '3',
      note: 'Rounding and a discount',
    },
    {
      name: 'Largest difference',
      value: '€18.40',
      note: 'One order',
    },
  ],
};

/** Fills the gaps. */
export function readMismatchedTotalsOptions(
  options: Partial<MismatchedTotalsOptions> = {},
): MismatchedTotalsOptions {
  return { ...MISMATCHED_TOTALS_DEFAULTS, ...options };
}
