/** What a market can choose about this widget. */
export interface ExpiringProofsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_PROOFS_DEFAULTS: ExpiringProofsOptions = {
  title: 'Next proof to expire',
  link: 'Open the proof',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringProofsOptions(
  options: Partial<ExpiringProofsOptions> = {},
): ExpiringProofsOptions {
  return { ...EXPIRING_PROOFS_DEFAULTS, ...options };
}
