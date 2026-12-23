/** What a market can choose about this widget. */
export interface WhoCoversForWhomOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WHO_COVERS_FOR_WHOM_DEFAULTS: WhoCoversForWhomOptions = {
  title: 'Who covers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWhoCoversForWhomOptions(
  options: Partial<WhoCoversForWhomOptions> = {},
): WhoCoversForWhomOptions {
  const chosen = { ...WHO_COVERS_FOR_WHOM_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
