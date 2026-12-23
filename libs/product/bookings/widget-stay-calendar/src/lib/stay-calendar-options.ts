/** What a market can choose about this widget. */
export interface StayCalendarOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STAY_CALENDAR_DEFAULTS: StayCalendarOptions = {
  title: 'When can you stay?',
  attribute: 'booked-nights',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStayCalendarOptions(
  options: Partial<StayCalendarOptions> = {},
): StayCalendarOptions {
  return { ...STAY_CALENDAR_DEFAULTS, ...options };
}
