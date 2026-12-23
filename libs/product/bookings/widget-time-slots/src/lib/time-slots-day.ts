/** A day with free times. */
export interface TimeSlotsDay {
  readonly day: string;
  readonly times: readonly string[];
}

export interface TimeSlotsMoment {
  readonly day: string;
  readonly time: string;
}
