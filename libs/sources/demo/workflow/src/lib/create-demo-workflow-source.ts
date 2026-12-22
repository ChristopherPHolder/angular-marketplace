import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { WorkflowSource } from '@marketplace/entities/workflow/contract';
import {
  Workflow,
  WorkflowDraft,
  canWorkflowBecome,
  workflowTitle,
  selectWorkflows,
  workflowProblem,
} from '@marketplace/entities/workflow/model';

import { WorkflowRecord, makeWorkflows } from './make-workflows';

/** Workflows that live in memory. What people change stays until the server stops. */
export function createDemoWorkflowSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): WorkflowSource {
  const demo = connection.market(market);

  const settle = (item: WorkflowRecord): Workflow => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    versions: item.versions.map((one) => ({
      ...one,
      publishedByName: demo.nameOf('user', one.publishedById),
    })),
  });
  const table = demo.table<Workflow>(
    'workflow',
    workflowTitle,
    (start, chance) => makeWorkflows(start, chance).map(settle),
  );

  return demoSource<Workflow, WorkflowDraft, WorkflowRecord>({
    label: 'workflow',
    table,
    select: selectWorkflows,
    begin: (draft, id) => ({
      status: 'draft',
      version: 0,
      versions: [],
      runs: 0,
      successRate: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canWorkflowBecome,
    problem: (after) => workflowProblem(after),
  });
}
