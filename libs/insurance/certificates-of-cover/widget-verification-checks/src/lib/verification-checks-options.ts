/** What a market can choose about this widget. */
export interface VerificationChecksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VERIFICATION_CHECKS_DEFAULTS: VerificationChecksOptions = {
  title: 'Checks by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVerificationChecksOptions(
  options: Partial<VerificationChecksOptions> = {},
): VerificationChecksOptions {
  const chosen = { ...VERIFICATION_CHECKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
