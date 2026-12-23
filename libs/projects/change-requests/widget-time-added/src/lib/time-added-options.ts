/** What a market can choose about this widget. */
export interface TimeAddedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIME_ADDED_DEFAULTS: TimeAddedOptions = {
  title: 'Requests by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTimeAddedOptions(
  options: Partial<TimeAddedOptions> = {},
): TimeAddedOptions {
  const chosen = { ...TIME_ADDED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
