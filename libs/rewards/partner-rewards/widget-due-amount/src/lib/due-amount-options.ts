/** What a market can choose about this widget. */
export interface DueAmountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_AMOUNT_DEFAULTS: DueAmountOptions = {
  title: 'Owed to partners',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDueAmountOptions(
  options: Partial<DueAmountOptions> = {},
): DueAmountOptions {
  const chosen = { ...DUE_AMOUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
