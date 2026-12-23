/** What a market can choose about this widget. */
export interface UnmatchedLinesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNMATCHED_LINES_DEFAULTS: UnmatchedLinesOptions = {
  title: 'Unmatched lines',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnmatchedLinesOptions(
  options: Partial<UnmatchedLinesOptions> = {},
): UnmatchedLinesOptions {
  const chosen = { ...UNMATCHED_LINES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
