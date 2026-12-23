/** What a market can choose about this widget. */
export interface MissingProofsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_PROOFS_DEFAULTS: MissingProofsOptions = {
  title: 'Missing proofs',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingProofsOptions(
  options: Partial<MissingProofsOptions> = {},
): MissingProofsOptions {
  const chosen = { ...MISSING_PROOFS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
