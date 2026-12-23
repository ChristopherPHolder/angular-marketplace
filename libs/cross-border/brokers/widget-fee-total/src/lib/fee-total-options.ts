/** What a market can choose about this widget. */
export interface FeeTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEE_TOTAL_DEFAULTS: FeeTotalOptions = {
  title: 'Broker fees',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeeTotalOptions(
  options: Partial<FeeTotalOptions> = {},
): FeeTotalOptions {
  const chosen = { ...FEE_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
