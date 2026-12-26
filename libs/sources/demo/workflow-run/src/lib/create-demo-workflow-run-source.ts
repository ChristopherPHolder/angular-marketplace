import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  WORKFLOW_RUN_KIND,
  WorkflowRun,
  WorkflowRunDraft,
} from '@marketplace/entities/workflow-run/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { WorkflowRunRecord, makeWorkflowRuns } from './make-workflow-runs';

/** Runs that live in memory. What people change stays until the server stops. */
export function createDemoWorkflowRunSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<WorkflowRun, WorkflowRunDraft> {
  const demo = connection.market(market);

  const settle = (item: WorkflowRunRecord): WorkflowRun => ({
    ...item,
    workflowName: demo.nameOf('workflow', item.workflowId),
    startedByName: item.startedById
      ? demo.nameOf('user', item.startedById)
      : undefined,
  });
  const table = demo.tableOf(WORKFLOW_RUN_KIND, makeWorkflowRuns, settle);

  return demoSource<WorkflowRun, WorkflowRunDraft, WorkflowRunRecord>({
    kind: WORKFLOW_RUN_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'running',
        number: `R-${5_000 + number}`,
        version: 0,
        steps: [],
        values: {},
        depth: 0,
        startedAt: now,
        ...draft,
        id,
      };
    },
    settle,
  });
}
