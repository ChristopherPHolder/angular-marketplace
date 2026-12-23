/** What a market can choose about this widget. */
export interface TimetableOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIMETABLE_DEFAULTS: TimetableOptions = {
  title: 'Timetable',
  attribute: 'timetable',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readTimetableOptions(
  options: Partial<TimetableOptions> = {},
): TimetableOptions {
  return { ...TIMETABLE_DEFAULTS, ...options };
}
