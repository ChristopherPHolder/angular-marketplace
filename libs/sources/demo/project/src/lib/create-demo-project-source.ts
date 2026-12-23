import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ProjectSource } from '@marketplace/entities/project/contract';
import {
  Project,
  ProjectDraft,
  canProjectBecome,
  projectTitle,
  selectProjects,
  projectProblem,
} from '@marketplace/entities/project/model';

import { ProjectRecord, makeProjects } from './make-projects';

/** Projects that live in memory. What people change stays until the server stops. */
export function createDemoProjectSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ProjectSource {
  const demo = connection.market(market);

  const settle = (item: ProjectRecord): Project => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Project>('project', projectTitle, (start, chance) =>
    makeProjects(start, chance).map(settle),
  );

  return demoSource<Project, ProjectDraft, ProjectRecord>({
    label: 'project',
    table,
    select: selectProjects,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,

    canBecome: canProjectBecome,
    problem: (after) => projectProblem(after),
  });
}
