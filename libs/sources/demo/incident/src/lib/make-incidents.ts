import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Incident } from '@marketplace/entities/incident/model';

/** Without what is worked out each time: names that follow from the rest. */
export type IncidentRecord = Omit<Incident, 'reporterName' | 'assigneeName'>;

/** Incidents on the first day, the same ones every time the server starts. */
export function makeIncidents(
  demo: DemoStart,
  chance: Chance,
): readonly IncidentRecord[] {
  const WHAT = [
    ['Payments are slow', 'system'],
    ['Water in the cellar', 'building'],
    ['Wrong labels printed', 'quality'],
    ['Search finds nothing', 'system'],
  ] as const;
  return count(72, (number) => {
    const status = chance.weighted({ open: 2, working: 2, resolved: 8 });
    const [title, area] = chance.pick(WHAT);
    const started =
      status === 'resolved' ? chance.between(3, 60) : chance.between(0, 3);
    return {
      id: `demo:${number}`,
      title,
      status,
      area,
      severity: chance.weighted({ minor: 6, major: 3, critical: 1 }),
      reporterId: chance.pick(demo.world.company.employees).id,
      assigneeId:
        status === 'open'
          ? undefined
          : chance.pick(demo.world.company.employees).id,
      startedAt: demo.at(-started),
      resolvedAt: status === 'resolved' ? demo.at(-started + 1) : undefined,
      summary: chance.happens(0.4) ? 'We are finding out more.' : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
