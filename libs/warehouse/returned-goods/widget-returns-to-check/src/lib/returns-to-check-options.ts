/** What a market can choose about this widget. */
export interface ReturnsToCheckOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RETURNS_TO_CHECK_DEFAULTS: ReturnsToCheckOptions = {
  title: 'Returns to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReturnsToCheckOptions(
  options: Partial<ReturnsToCheckOptions> = {},
): ReturnsToCheckOptions {
  const chosen = { ...RETURNS_TO_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
