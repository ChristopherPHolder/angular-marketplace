/** A day with free times. */
export interface ViewingSlotsDay {
  readonly day: string;
  readonly times: readonly string[];
}

export interface ViewingSlotsMoment {
  readonly day: string;
  readonly time: string;
}
