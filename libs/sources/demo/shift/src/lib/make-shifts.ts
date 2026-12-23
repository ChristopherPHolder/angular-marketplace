import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Shift } from '@marketplace/entities/shift/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ShiftRecord = Omit<Shift, 'userName' | 'storeName'>;

/** Who works in which team, by their place among the people who work here, and from when. */
const PLANNED = [
  ['counter', 3, 8],
  ['counter', 4, 11],
  ['counter', 5, 8],
  ['counter', 6, 11],
  ['counter', 7, 9],
  ['service', 8, 11],
  ['service', 10, 9],
  ['office', 0, 8],
] as const;

/** That hour of that day, whatever time it is now. */
const at = (demo: DemoStart, day: number, hour: number): string => {
  const date = new Date(demo.at(day));
  date.setUTCHours(hour, 0, 0, 0);
  return date.toISOString();
};

/** Shifts on the first day, the same ones every time the server starts. */
export function makeShifts(
  demo: DemoStart,
  chance: Chance,
): readonly ShiftRecord[] {
  const { employees, stores } = demo.world.company;
  // Everybody planned has a shift a day: from twelve days ago until nine days from now.
  return count(176, (number) => {
    const place = (number - 1) % PLANNED.length;
    const day = Math.floor((number - 1) / PLANNED.length) - 12;
    const [team, person, start] = PLANNED[place];
    const isPast = day < 0;
    const isOpen = !isPast && number % 13 === 5;
    const status = isPast
      ? chance.weighted({ done: 14, cancelled: 1 })
      : isOpen
        ? 'open'
        : chance.weighted({ planned: 5, confirmed: 8, offered: 2 });
    return {
      id: `demo:${number}`,
      status,
      team,
      work: start < 10 ? 'Early shift' : 'Late shift',
      userId: isOpen ? undefined : employees[person].id,
      storeId: team === 'counter' ? stores[place % 5].id : undefined,
      startsAt: at(demo, day, start),
      endsAt: at(demo, day, start + 8),
      breakMinutes: 30,
      note:
        status === 'offered'
          ? 'Swap with me? I have a wedding to go to.'
          : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
