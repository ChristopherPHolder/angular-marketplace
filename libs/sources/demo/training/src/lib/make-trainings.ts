import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Training } from '@marketplace/entities/training/model';

/** Without what is worked out each time: names that follow from the rest. */
export type TrainingRecord = Omit<Training, 'userName'>;

const SUBJECTS = [
  ['Fire safety', 'safety'],
  ['First aid', 'safety'],
  ['At the till', 'sales'],
  ['Driving a van', 'driving'],
  ['Keeping data safe', 'law'],
] as const;

/** Trainings on the first day, the same ones every time the server starts. */
export function makeTrainings(
  demo: DemoStart,
  chance: Chance,
): readonly TrainingRecord[] {
  const { employees } = demo.world.company;
  return count(96, (number) => {
    const [title, topic] = SUBJECTS[number % SUBJECTS.length];
    const status = chance.weighted({ open: 3, booked: 2, passed: 6 });
    return {
      id: `demo:${number}`,
      status,
      title,
      topic,
      userId:
        employees[Math.floor(number / SUBJECTS.length) % employees.length].id,
      trainer: status === 'open' ? undefined : 'Harbour Academy',
      hours: chance.between(1, 8),
      required: topic === 'safety',
      dueAt: demo.at(chance.between(-20, 80)),
      passedAt:
        status === 'passed' ? demo.at(-chance.between(5, 700)) : undefined,
      validMonths: topic === 'safety' ? 12 : 24,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
