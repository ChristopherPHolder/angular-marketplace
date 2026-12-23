import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { SyncRun } from '@marketplace/entities/sync-run/model';

/** Sync runs on the first day, the same ones every time the server starts. */
export function makeSyncRuns(
  demo: DemoStart,
  chance: Chance,
): readonly SyncRun[] {
  return count(90, (number) => {
    const status = chance.weighted({ running: 1, succeeded: 8, failed: 1 });
    const read = chance.between(100, 900);
    const started = chance.between(0, 10);
    return {
      id: `demo:${number}`,
      status,
      connectionName: chance.pick([
        'Old shop',
        'Warehouse system',
        'Accounting',
      ]),
      job: chance.pick(['Listings', 'Stock levels', 'Invoices']),
      direction: chance.pick(['in', 'out'] as const),
      startedAt: demo.at(-started),
      finishedAt: status === 'running' ? undefined : demo.at(-started),
      read,
      changed: chance.between(0, 90),
      failed: status === 'failed' ? chance.between(1, 9) : 0,
      problem:
        status === 'failed' ? 'The other side did not answer.' : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
