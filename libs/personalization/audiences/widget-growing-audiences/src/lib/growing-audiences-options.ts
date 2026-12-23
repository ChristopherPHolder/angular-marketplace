/** What a market can choose about this widget. */
export interface GrowingAudiencesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GROWING_AUDIENCES_DEFAULTS: GrowingAudiencesOptions = {
  title: 'Growing audiences',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGrowingAudiencesOptions(
  options: Partial<GrowingAudiencesOptions> = {},
): GrowingAudiencesOptions {
  const chosen = { ...GROWING_AUDIENCES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
