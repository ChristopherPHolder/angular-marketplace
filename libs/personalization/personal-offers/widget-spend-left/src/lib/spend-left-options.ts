/** One line in the studio. */
export interface SpendLeftFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface SpendLeftOptions {
  readonly title: string;
  readonly facts: readonly SpendLeftFact[];
}

export const SPEND_LEFT_DEFAULTS: SpendLeftOptions = {
  title: 'Spend left',
  facts: [
    {
      name: 'Budget this month',
      value: '€40,000',
      note: 'Agreed with finance',
    },
    {
      name: 'Given so far',
      value: '€26,300',
      note: 'By redeemed offers',
    },
    {
      name: 'Left',
      value: '€13,700',
      note: 'Enough until the 28th',
    },
  ],
};

/** Fills the gaps. */
export function readSpendLeftOptions(
  options: Partial<SpendLeftOptions> = {},
): SpendLeftOptions {
  return { ...SPEND_LEFT_DEFAULTS, ...options };
}
