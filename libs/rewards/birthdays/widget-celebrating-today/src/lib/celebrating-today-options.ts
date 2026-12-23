/** What a market can choose about this widget. */
export interface CelebratingTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CELEBRATING_TODAY_DEFAULTS: CelebratingTodayOptions = {
  title: 'Celebrating',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCelebratingTodayOptions(
  options: Partial<CelebratingTodayOptions> = {},
): CelebratingTodayOptions {
  const chosen = { ...CELEBRATING_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
