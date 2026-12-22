import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Task } from '@marketplace/entities/task/model';
import type { TaskStep } from '@marketplace/entities/task/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type TaskRecord = Omit<
  Task,
  'assigneeName' | 'createdByName' | 'aboutName'
>;

const KINDS = [
  'approve',
  'check',
  'prepare',
  'follow-up',
  'maintenance',
  'other',
] as const;
const stepsOf = (...texts: readonly string[]): readonly TaskStep[] =>
  texts.map((text) => ({ text, done: false }));
const NOTES = [
  'This can wait until Friday.',
  'Ask before you change anything.',
  'Take somebody with you.',
];
type Other = readonly [title: string, ...steps: string[]];
const OTHERS: Readonly<
  Record<'prepare' | 'maintenance' | 'other', readonly Other[]>
> = {
  prepare: [
    ['Write the summer newsletter', 'Choose the pictures', 'Have it read'],
    ['Plan the open day', 'Ask who comes', 'Order the chairs'],
  ],
  maintenance: [
    ['Repair the label printer', 'Find the fault', 'Order the part'],
    ['Change the lamps in the hall', 'Fetch the ladder'],
  ],
  other: [
    ['Put up the winter window'],
    ['Order new name tags'],
    ['Describe the new lamps'],
    ['Tidy up the shared folder', 'Ask who needs what'],
  ],
};

/** Tasks on the first day, the same ones every time the server starts. */
export function makeTasks(
  demo: DemoStart,
  chance: Chance,
): readonly TaskRecord[] {
  const { company, orders, people, listings, venues } = demo.world;
  const { employees, stores } = company;
  const coming = venues.events.filter(({ startsAt }) => startsAt > demo.at(0));
  return count(140, (number) => {
    const kind = KINDS[(number - 1) % KINDS.length];
    const round = Math.floor((number - 1) / KINDS.length);
    const status = chance.weighted({
      open: 6,
      doing: 3,
      waiting: 1,
      done: 6,
      cancelled: 1,
    });
    const isDone = status === 'done';
    const due =
      isDone || status === 'cancelled'
        ? -chance.between(1, 40)
        : chance.between(-3, 14);
    const about: Pick<Task, 'title' | 'aboutKind' | 'aboutId'> & {
      steps: readonly TaskStep[];
    } = (() => {
      if (kind === 'approve') {
        const { id, title } = listings[(round * 7) % listings.length];
        return {
          title: `Approve ${title}`,
          aboutKind: 'listing',
          aboutId: id,
          steps: stepsOf('Read the text', 'Look at the pictures'),
        };
      }
      if (kind === 'check') {
        const { id, name } = stores[round % stores.length];
        return {
          title: `Check the fire exits in ${name}`,
          aboutKind: 'store',
          aboutId: id,
          steps: stepsOf('Doors', 'Signs', 'Write down what is missing'),
        };
      }
      if (kind === 'prepare' && coming.length) {
        const { id, title } = coming[round % coming.length];
        return {
          title: `Set up for ${title}`,
          aboutKind: 'venue-event',
          aboutId: id,
          steps: stepsOf('Stage', 'Light and sound', 'Seats', 'Signs'),
        };
      }
      if (kind === 'follow-up') {
        if (round % 2) {
          const { id, number: orderNumber } = orders[round * 3];
          return {
            title: `Ask how ${orderNumber} went`,
            aboutKind: 'order',
            aboutId: id,
            steps: [],
          };
        }
        const { id, name } = people[(round * 7 + 3) % 60];
        return {
          title: `Call ${name} back`,
          aboutKind: 'user',
          aboutId: id,
          steps: [],
        };
      }
      const [title, ...steps] = chance.pick(OTHERS[kind]);
      return { title, steps: stepsOf(...steps) };
    })();
    return {
      ...about,
      id: `demo:${number}`,
      kind,
      status,
      steps: about.steps.map((step, index) => ({
        ...step,
        done: isDone || (status === 'doing' && index === 0),
      })),
      note: chance.happens(0.3) ? chance.pick(NOTES) : undefined,
      priority: chance.weighted({ normal: 6, high: 2, low: 2 }),
      assigneeId:
        status === 'open' && chance.happens(0.5)
          ? undefined
          : employees[number % employees.length].id,
      createdById: 'demo:3',
      dueAt: demo.at(due),
      createdAt: demo.at(Math.min(due, 0) - chance.between(1, 12)),
      finishedAt: isDone ? demo.at(due - chance.next()) : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
