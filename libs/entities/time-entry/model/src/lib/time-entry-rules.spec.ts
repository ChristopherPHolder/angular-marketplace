import type { TimeEntry } from './time-entry';
import {
  canTimeEntryBecome,
  isTimeEntryOpen,
  nextTimeEntryStatuses,
  timeEntryProblem,
  workedHours,
} from './time-entry-rules';

const timeEntry: TimeEntry = {
  id: 'demo:1',
  status: 'running',
  work: 'Counter',
  userId: 'demo:1',
  userName: 'Somebody',
  startedAt: '2026-03-09T12:00:00Z',
  breakMinutes: 0,
  source: 'clock',
};
const create = (changes: Partial<TimeEntry> = {}): TimeEntry => ({
  ...timeEntry,
  ...changes,
});

describe('the rules of a time entry', () => {
  it('goes from running only where it may', () => {
    const one = create({ status: 'running' });

    expect(nextTimeEntryStatuses(one)).toEqual(['recorded']);
    expect(canTimeEntryBecome(one, 'recorded')).toBe(true);
    expect(canTimeEntryBecome(one, 'approved')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isTimeEntryOpen(create({ status: 'running' }))).toBe(true);
    expect(isTimeEntryOpen(create({ status: 'approved' }))).toBe(false);
  });

  const startedAt = '2026-03-09T08:00:00Z';

  it('counts the hours without the break', () => {
    expect(
      workedHours(
        create({
          startedAt,
          endedAt: '2026-03-09T16:00:00Z',
          breakMinutes: 30,
        }),
      ),
    ).toBe(7.5);
    expect(workedHours(create({ endedAt: undefined }))).toBe(0);
  });

  it('needs an end once it stopped running', () => {
    expect(
      timeEntryProblem(create({ status: 'recorded', endedAt: undefined })),
    ).toBe('Say when it ended');
  });
});
