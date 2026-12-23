/** What a market can choose about this widget. */
export interface TimeOpenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIME_OPEN_DEFAULTS: TimeOpenOptions = {
  title: 'Follow-ups by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTimeOpenOptions(
  options: Partial<TimeOpenOptions> = {},
): TimeOpenOptions {
  const chosen = { ...TIME_OPEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
