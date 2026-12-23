/** What a market can choose about this widget. */
export interface LeftToSpendOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LEFT_TO_SPEND_DEFAULTS: LeftToSpendOptions = {
  title: 'Budgets used up',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLeftToSpendOptions(
  options: Partial<LeftToSpendOptions> = {},
): LeftToSpendOptions {
  return { ...LEFT_TO_SPEND_DEFAULTS, ...options };
}
