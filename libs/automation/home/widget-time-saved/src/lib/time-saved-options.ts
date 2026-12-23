/** What a market can choose about this widget. */
export interface TimeSavedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIME_SAVED_DEFAULTS: TimeSavedOptions = {
  title: 'Time saved',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTimeSavedOptions(
  options: Partial<TimeSavedOptions> = {},
): TimeSavedOptions {
  const chosen = { ...TIME_SAVED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
