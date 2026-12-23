/** One session in the week. */
export interface TimetableRecord {
  readonly day: string;
  readonly time: string;
  readonly what: string;
  readonly places: number;
}
