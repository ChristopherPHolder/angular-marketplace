/** What a market can choose about this widget. */
export interface BinsFullOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BINS_FULL_DEFAULTS: BinsFullOptions = {
  title: 'Full bins',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBinsFullOptions(
  options: Partial<BinsFullOptions> = {},
): BinsFullOptions {
  const chosen = { ...BINS_FULL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
