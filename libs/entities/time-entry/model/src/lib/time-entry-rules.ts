import type { TimeEntry } from './time-entry';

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
