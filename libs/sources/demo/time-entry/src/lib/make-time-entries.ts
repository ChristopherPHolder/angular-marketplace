import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { TimeEntry } from '@marketplace/entities/time-entry/model';

/** Without what is worked out each time: names that follow from the rest. */
export type TimeEntryRecord = Omit<TimeEntry, 'userName'>;

/** That hour of that day, whatever time it is now. */
const at = (demo: DemoStart, day: number, hour: number): string => {
  const date = new Date(demo.at(day));
  date.setUTCHours(hour, 0, 0, 0);
  return date.toISOString();
};

/** Time entries on the first day, the same ones every time the server starts. */
export function makeTimeEntries(
  demo: DemoStart,
  chance: Chance,
): readonly TimeEntryRecord[] {
  const { employees } = demo.world.company;
  return count(160, (number) => {
    const day = -Math.floor((number - 1) / 12);
    const start = chance.between(6, 11);
    const status =
      day === 0
        ? 'running'
        : day > -3
          ? 'recorded'
          : chance.weighted({ approved: 12, rejected: 1 });
    return {
      id: `demo:${number}`,
      status,
      work: chance.pick([
        'Counter',
        'Packing orders',
        'Stock count',
        'Deliveries',
      ]),
      userId: employees[number % employees.length].id,
      startedAt: at(demo, day, start),
      endedAt:
        status === 'running'
          ? undefined
          : at(demo, day, start + chance.between(4, 9)),
      breakMinutes: 30,
      source: chance.weighted({ clock: 6, phone: 3, hand: 1 }),
      note: status === 'rejected' ? 'Forgot to clock out.' : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
