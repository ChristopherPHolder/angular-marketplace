/** What a market can choose about this widget. */
export interface RankingPreviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RANKING_PREVIEW_DEFAULTS: RankingPreviewOptions = {
  title: 'Ranking preview',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRankingPreviewOptions(
  options: Partial<RankingPreviewOptions> = {},
): RankingPreviewOptions {
  const chosen = { ...RANKING_PREVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
