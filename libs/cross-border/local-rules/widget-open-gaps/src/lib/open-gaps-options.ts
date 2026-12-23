/** What a market can choose about this widget. */
export interface OpenGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_GAPS_DEFAULTS: OpenGapsOptions = {
  title: 'Open gaps',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenGapsOptions(
  options: Partial<OpenGapsOptions> = {},
): OpenGapsOptions {
  const chosen = { ...OPEN_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
