/** What a market can choose about this widget. */
export interface MissingCodesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_CODES_DEFAULTS: MissingCodesOptions = {
  title: 'Papers to complete',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingCodesOptions(
  options: Partial<MissingCodesOptions> = {},
): MissingCodesOptions {
  const chosen = { ...MISSING_CODES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
