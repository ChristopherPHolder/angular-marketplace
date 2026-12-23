/** What a market can choose about this widget. */
export interface PendingVerificationOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_VERIFICATION_DEFAULTS: PendingVerificationOptions = {
  title: 'Changes to verify',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingVerificationOptions(
  options: Partial<PendingVerificationOptions> = {},
): PendingVerificationOptions {
  const chosen = { ...PENDING_VERIFICATION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
