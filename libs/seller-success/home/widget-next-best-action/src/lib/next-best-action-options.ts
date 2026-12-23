/** What a market can choose about this widget. */
export interface NextBestActionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_BEST_ACTION_DEFAULTS: NextBestActionOptions = {
  title: 'Do this next',
  count: 1,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextBestActionOptions(
  options: Partial<NextBestActionOptions> = {},
): NextBestActionOptions {
  const chosen = { ...NEXT_BEST_ACTION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
