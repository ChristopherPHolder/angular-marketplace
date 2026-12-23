/** What a market can choose about this widget. */
export interface BestMomentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_MOMENTS_DEFAULTS: BestMomentsOptions = {
  title: 'Best moments',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBestMomentsOptions(
  options: Partial<BestMomentsOptions> = {},
): BestMomentsOptions {
  const chosen = { ...BEST_MOMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
