import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Absence } from '@marketplace/entities/absence/model';

/** Without what is worked out each time: names that follow from the rest. */
export type AbsenceRecord = Omit<Absence, 'userName' | 'standInName'>;

const SUMMARIES = {
  holiday: 'Holiday',
  sick: 'Flu',
  training: 'Course day',
  parental: 'Parental leave',
  unpaid: 'Family matters',
};

/** Absences on the first day, the same ones every time the server starts. */
export function makeAbsences(
  demo: DemoStart,
  chance: Chance,
): readonly AbsenceRecord[] {
  const { employees } = demo.world.company;
  return count(80, (number) => {
    const kind = chance.weighted({
      holiday: 8,
      sick: 4,
      training: 2,
      parental: 1,
      unpaid: 1,
    });
    const first = chance.between(-90, 90);
    return {
      id: `demo:${number}`,
      status:
        first < 0
          ? 'approved'
          : chance.weighted({
              asked: 3,
              approved: 5,
              declined: 1,
              withdrawn: 1,
            }),
      summary: SUMMARIES[kind],
      kind,
      userId: employees[number % employees.length].id,
      from: demo.at(first),
      until: demo.at(first + chance.between(0, kind === 'holiday' ? 12 : 4)),
      halfDay: chance.happens(0.1),
      standInId: chance.happens(0.6)
        ? employees[(number + 1) % employees.length].id
        : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
