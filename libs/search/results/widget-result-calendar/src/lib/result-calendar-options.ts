/** What a market can choose about this widget. */
export interface ResultCalendarOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_CALENDAR_DEFAULTS: ResultCalendarOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultCalendarOptions(
  options: Partial<ResultCalendarOptions> = {},
): ResultCalendarOptions {
  return { ...RESULT_CALENDAR_DEFAULTS, ...options };
}
