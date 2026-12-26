import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Project,
  PROJECT_KIND,
  ProjectDraft,
  projectProblem,
} from '@marketplace/entities/project/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ProjectRecord, makeProjects } from './make-projects';

/** Projects that live in memory. What people change stays until the server stops. */
export function createDemoProjectSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Project, ProjectDraft> {
  const demo = connection.market(market);

  const settle = (item: ProjectRecord): Project => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(PROJECT_KIND, makeProjects, settle);

  return demoSource<Project, ProjectDraft, ProjectRecord>({
    kind: PROJECT_KIND,
    table,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,
    problem: (after) => projectProblem(after),
  });
}
