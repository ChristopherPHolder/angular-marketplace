/** What a market can choose about this widget. */
export interface PeakWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PEAK_WEEK_DEFAULTS: PeakWeekOptions = {
  title: 'Peak weeks planned',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPeakWeekOptions(
  options: Partial<PeakWeekOptions> = {},
): PeakWeekOptions {
  const chosen = { ...PEAK_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
