/** What a market can choose about this widget. */
export interface BestSegmentOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_SEGMENT_DEFAULTS: BestSegmentOptions = {
  title: 'Best audiences',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBestSegmentOptions(
  options: Partial<BestSegmentOptions> = {},
): BestSegmentOptions {
  const chosen = { ...BEST_SEGMENT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
