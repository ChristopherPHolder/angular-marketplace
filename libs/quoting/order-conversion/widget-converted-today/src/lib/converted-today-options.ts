/** What a market can choose about this widget. */
export interface ConvertedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONVERTED_TODAY_DEFAULTS: ConvertedTodayOptions = {
  title: 'Newest orders',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readConvertedTodayOptions(
  options: Partial<ConvertedTodayOptions> = {},
): ConvertedTodayOptions {
  const chosen = { ...CONVERTED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
