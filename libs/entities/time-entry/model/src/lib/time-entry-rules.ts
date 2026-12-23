import type { TimeEntry } from './time-entry';
import type { TimeEntryStatus } from './time-entry-options';

/** What to call one, in a list or a page title. */
export function timeEntryTitle(timeEntry: TimeEntry): string {
  return timeEntry.work;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<TimeEntryStatus, readonly TimeEntryStatus[]>> = {
  running: ['recorded'],
  recorded: ['approved', 'rejected'],
  approved: [],
  rejected: ['recorded'],
};

const OPEN: readonly TimeEntryStatus[] = ['running', 'recorded', 'rejected'];

export function nextTimeEntryStatuses({
  status,
}: Pick<TimeEntry, 'status'>): readonly TimeEntryStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canTimeEntryBecome(
  { status }: Pick<TimeEntry, 'status'>,
  next: TimeEntryStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isTimeEntryOpen({
  status,
}: Pick<TimeEntry, 'status'>): boolean {
  return OPEN.includes(status);
}

type Clocked = Pick<TimeEntry, 'startedAt' | 'endedAt' | 'breakMinutes'>;

/** Without the break, and nothing while still running. */
export function workedHours({
  startedAt,
  endedAt,
  breakMinutes,
}: Clocked): number {
  if (!endedAt) return 0;
  const hours =
    (Date.parse(endedAt) - Date.parse(startedAt)) / 3_600_000 -
    breakMinutes / 60;
  return Math.max(0, Math.round(hours * 100) / 100);
}

export function timeEntryProblem({
  status,
  startedAt,
  endedAt,
}: TimeEntry): string | undefined {
  if (endedAt && Date.parse(endedAt) < Date.parse(startedAt))
    return 'It can’t end before it starts';
  return status !== 'running' && !endedAt ? 'Say when it ended' : undefined;
}
