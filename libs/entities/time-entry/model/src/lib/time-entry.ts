import type { TimeEntrySource, TimeEntryStatus } from './time-entry-options';

/** One time entry, whichever source it comes from. */
export interface TimeEntry {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: TimeEntryStatus;
  readonly work: string;
  readonly userId: string;
  readonly userName: string;
  readonly startedAt: string;
  readonly endedAt?: string;
  /** In minutes. */
  readonly breakMinutes: number;
  readonly source: TimeEntrySource;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type TimeEntryDraft = Omit<TimeEntry, 'id' | 'userName' | 'status'> & {
  /** Without it, a new one starts as `running`. */
  readonly status?: TimeEntryStatus;
};
