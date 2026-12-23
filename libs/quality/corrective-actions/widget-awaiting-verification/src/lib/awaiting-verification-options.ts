/** What a market can choose about this widget. */
export interface AwaitingVerificationOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_VERIFICATION_DEFAULTS: AwaitingVerificationOptions = {
  title: 'Awaiting verification',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingVerificationOptions(
  options: Partial<AwaitingVerificationOptions> = {},
): AwaitingVerificationOptions {
  const chosen = { ...AWAITING_VERIFICATION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
