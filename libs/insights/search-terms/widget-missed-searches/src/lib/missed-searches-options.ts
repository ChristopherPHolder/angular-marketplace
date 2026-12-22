/** What a market can choose about this widget. */
export interface MissedSearchesOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSED_SEARCHES_DEFAULTS: MissedSearchesOptions = {
  title: 'What people didn’t find',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissedSearchesOptions(
  options: Partial<MissedSearchesOptions> = {},
): MissedSearchesOptions {
  const chosen = { ...MISSED_SEARCHES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
