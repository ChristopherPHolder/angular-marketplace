/** What a market can choose about this widget. */
export interface StackedChargesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STACKED_CHARGES_DEFAULTS: StackedChargesOptions = {
  title: 'Stacked charges',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStackedChargesOptions(
  options: Partial<StackedChargesOptions> = {},
): StackedChargesOptions {
  const chosen = { ...STACKED_CHARGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
