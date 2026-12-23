/** What a market can choose about this widget. */
export interface UnpostedLinesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPOSTED_LINES_DEFAULTS: UnpostedLinesOptions = {
  title: 'Lines to post',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpostedLinesOptions(
  options: Partial<UnpostedLinesOptions> = {},
): UnpostedLinesOptions {
  const chosen = { ...UNPOSTED_LINES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
