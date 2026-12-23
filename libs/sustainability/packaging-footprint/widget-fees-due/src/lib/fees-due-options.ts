/** What a market can choose about this widget. */
export interface FeesDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEES_DUE_DEFAULTS: FeesDueOptions = {
  title: 'Packaging reports due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeesDueOptions(
  options: Partial<FeesDueOptions> = {},
): FeesDueOptions {
  const chosen = { ...FEES_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
