/** What a market can choose about this widget. */
export interface MismatchCountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISMATCH_COUNT_DEFAULTS: MismatchCountOptions = {
  title: 'Bills by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMismatchCountOptions(
  options: Partial<MismatchCountOptions> = {},
): MismatchCountOptions {
  const chosen = { ...MISMATCH_COUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
