import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Workflow,
  WORKFLOW_KIND,
  WorkflowDraft,
  workflowProblem,
} from '@marketplace/entities/workflow/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { WorkflowRecord, makeWorkflows } from './make-workflows';

/** Workflows that live in memory. What people change stays until the server stops. */
export function createDemoWorkflowSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Workflow, WorkflowDraft> {
  const demo = connection.market(market);

  const settle = (item: WorkflowRecord): Workflow => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    versions: item.versions.map((one) => ({
      ...one,
      publishedByName: demo.nameOf('user', one.publishedById),
    })),
  });
  const table = demo.tableOf(WORKFLOW_KIND, makeWorkflows, settle);

  return demoSource<Workflow, WorkflowDraft, WorkflowRecord>({
    kind: WORKFLOW_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      version: 0,
      versions: [],
      runs: 0,
      successRate: 0,
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => workflowProblem(after),
  });
}
