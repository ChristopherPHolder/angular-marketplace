/** What a market can choose about this widget. */
export interface AwaitingSignOffOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_SIGN_OFF_DEFAULTS: AwaitingSignOffOptions = {
  title: 'Waiting for signature',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingSignOffOptions(
  options: Partial<AwaitingSignOffOptions> = {},
): AwaitingSignOffOptions {
  const chosen = { ...AWAITING_SIGN_OFF_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
