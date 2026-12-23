/** What a market can choose about this widget. */
export interface ExpiringProofOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_PROOF_DEFAULTS: ExpiringProofOptions = {
  title: 'Next proof to expire',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringProofOptions(
  options: Partial<ExpiringProofOptions> = {},
): ExpiringProofOptions {
  return { ...EXPIRING_PROOF_DEFAULTS, ...options };
}
