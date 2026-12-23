/** What a market can choose about this widget. */
export interface GapsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GAPS_TODAY_DEFAULTS: GapsTodayOptions = {
  title: 'To be scheduled',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGapsTodayOptions(
  options: Partial<GapsTodayOptions> = {},
): GapsTodayOptions {
  const chosen = { ...GAPS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
