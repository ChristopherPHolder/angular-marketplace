import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Report } from '@marketplace/entities/report/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ReportRecord = Omit<Report, 'ownerName'>;

/** Reports on the first day, the same ones every time the server starts. */
export function makeReports(
  demo: DemoStart,
  chance: Chance,
): readonly ReportRecord[] {
  const REPORTS = [
    ['Sales by week', 'sales', 'What was sold and where.'],
    ['Removed listings', 'trust', 'What was taken down and why.'],
    ['Packaging we used', 'environment', 'How much, and of what.'],
    ['Open invoices', 'finance', 'Who still has to pay.'],
  ] as const;
  return count(60, (number) => {
    const status = chance.weighted({ draft: 1, published: 7, archived: 1 });
    const [title, topic, summary] = chance.pick(REPORTS);
    return {
      id: `demo:${number}`,
      title: `${title} ${number}`,
      status,
      topic,
      summary,
      schedule: chance.pick(['once', 'weekly', 'monthly'] as const),
      ownerId: chance.pick(demo.world.company.employees).id,
      rows: chance.between(5, 4000),
      lastRunAt:
        status === 'draft' ? undefined : demo.at(-chance.between(0, 30)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
