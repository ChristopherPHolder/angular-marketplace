/** What a market can choose about this widget. */
export interface FeePerMethodOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEE_PER_METHOD_DEFAULTS: FeePerMethodOptions = {
  title: 'Volume per method',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeePerMethodOptions(
  options: Partial<FeePerMethodOptions> = {},
): FeePerMethodOptions {
  const chosen = { ...FEE_PER_METHOD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
