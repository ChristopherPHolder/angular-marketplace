/** What a market can choose about this widget. */
export interface NonCoveredOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NON_COVERED_DEFAULTS: NonCoveredOptions = {
  title: 'Not yet covered',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNonCoveredOptions(
  options: Partial<NonCoveredOptions> = {},
): NonCoveredOptions {
  const chosen = { ...NON_COVERED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
