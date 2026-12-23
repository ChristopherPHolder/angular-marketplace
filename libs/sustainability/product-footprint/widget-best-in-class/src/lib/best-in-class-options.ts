/** What a market can choose about this widget. */
export interface BestInClassOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_IN_CLASS_DEFAULTS: BestInClassOptions = {
  title: 'Best in class',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBestInClassOptions(
  options: Partial<BestInClassOptions> = {},
): BestInClassOptions {
  const chosen = { ...BEST_IN_CLASS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
