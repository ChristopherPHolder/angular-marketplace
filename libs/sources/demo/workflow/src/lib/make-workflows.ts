import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_WORKFLOWS,
  runDays,
} from '@marketplace/sources/made-up/world';
import type { Workflow } from '@marketplace/entities/workflow/model';

/** Without what is worked out each time: names that follow from the rest. */
export type WorkflowRecord = Omit<Workflow, 'ownerName'>;

/** Somebody of the staff looks after what each team needs. */
const OWNERS = {
  orders: 'demo:3',
  stock: 'demo:27',
  customers: 'demo:3',
  money: 'demo:54',
  content: 'demo:27',
};
const NOTES = [
  'A higher limit',
  'Asks somebody, too',
  'Nicer words',
  'Fewer steps',
];

/** Workflows on the first day, the same ones every time the server starts. */
export function makeWorkflows(
  demo: DemoStart,
  chance: Chance,
): readonly WorkflowRecord[] {
  return WORLD_WORKFLOWS.map(({ runs, version, status, ...one }) => {
    const ownerId = OWNERS[one.team];
    const changed = chance.between(1, 40);
    const [last] = runDays({ id: one.id, runs }, 1);
    return {
      ...one,
      status,
      version,
      ownerId,
      limitPerHour: chance.pick([30, 60, 100]),
      versions: count(version, (number) => ({
        number,
        note: number === 1 ? 'The first one' : chance.pick(NOTES),
        publishedById: ownerId,
        publishedByName: demo.nameOf('user', ownerId),
        publishedAt: demo.at(-(changed + (version - number) * 34)),
        // Older ones only differ in what they were called for: the demo starts with one definition each.
        definition: one.definition,
      })),
      runs: runs * (3 + (changed % 5)),
      successRate: runs ? chance.pick([100, 99, 98, 97, 96, 91, 84]) : 0,
      lastRunAt: last === undefined ? undefined : demo.at(-last),
      updatedAt: demo.at(-changed),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
