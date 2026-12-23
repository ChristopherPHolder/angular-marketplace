/** What a market can choose about this widget. */
export interface MonthCalendarOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MONTH_CALENDAR_DEFAULTS: MonthCalendarOptions = {
  title: 'Through the year',
  attribute: 'month-rating',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMonthCalendarOptions(
  options: Partial<MonthCalendarOptions> = {},
): MonthCalendarOptions {
  return { ...MONTH_CALENDAR_DEFAULTS, ...options };
}
