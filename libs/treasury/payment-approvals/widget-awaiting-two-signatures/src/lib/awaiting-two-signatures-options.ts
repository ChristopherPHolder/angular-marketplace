/** What a market can choose about this widget. */
export interface AwaitingTwoSignaturesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_TWO_SIGNATURES_DEFAULTS: AwaitingTwoSignaturesOptions = {
  title: 'Awaiting signatures',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingTwoSignaturesOptions(
  options: Partial<AwaitingTwoSignaturesOptions> = {},
): AwaitingTwoSignaturesOptions {
  const chosen = { ...AWAITING_TWO_SIGNATURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
