/** What a market can choose about this widget. */
export interface ExpiringProofOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_PROOF_DEFAULTS: ExpiringProofOptions = {
  title: 'Expiring proof',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringProofOptions(
  options: Partial<ExpiringProofOptions> = {},
): ExpiringProofOptions {
  const chosen = { ...EXPIRING_PROOF_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
