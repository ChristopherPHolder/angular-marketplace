import type { Project } from './project';
import { PROJECT_STATUSES } from './project-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Project>(
  {
    id: text,
    status: oneOf(PROJECT_STATUSES),
    name: text,
    ownerId: text,
    ownerName: text,
    budget: money,
    spent: money,
    progress: number,
    startsAt: moment,
    dueAt: moment,
  },
  {
    summary: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readProject(value: unknown): Project | undefined {
  return read(value);
}
