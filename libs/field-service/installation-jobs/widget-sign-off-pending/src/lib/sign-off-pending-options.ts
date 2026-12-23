/** What a market can choose about this widget. */
export interface SignOffPendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SIGN_OFF_PENDING_DEFAULTS: SignOffPendingOptions = {
  title: 'Sign-off pending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSignOffPendingOptions(
  options: Partial<SignOffPendingOptions> = {},
): SignOffPendingOptions {
  const chosen = { ...SIGN_OFF_PENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
