/** What a market can choose about this widget. */
export interface OpeningHoursOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPENING_HOURS_DEFAULTS: OpeningHoursOptions = {
  title: 'Open places',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpeningHoursOptions(
  options: Partial<OpeningHoursOptions> = {},
): OpeningHoursOptions {
  const chosen = { ...OPENING_HOURS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
