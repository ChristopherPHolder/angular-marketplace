/** What a market can choose about this widget. */
export interface AvailabilityCalendarOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVAILABILITY_CALENDAR_DEFAULTS: AvailabilityCalendarOptions = {
  title: 'When it is free',
  attribute: 'taken-days',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readAvailabilityCalendarOptions(
  options: Partial<AvailabilityCalendarOptions> = {},
): AvailabilityCalendarOptions {
  return { ...AVAILABILITY_CALENDAR_DEFAULTS, ...options };
}
