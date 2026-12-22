import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { WorkflowRunSource } from '@marketplace/entities/workflow-run/contract';
import {
  WorkflowRun,
  WorkflowRunDraft,
  canWorkflowRunBecome,
  workflowRunTitle,
  selectWorkflowRuns,
} from '@marketplace/entities/workflow-run/model';

import { WorkflowRunRecord, makeWorkflowRuns } from './make-workflow-runs';

/** Runs that live in memory. What people change stays until the server stops. */
export function createDemoWorkflowRunSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): WorkflowRunSource {
  const demo = connection.market(market);

  const settle = (item: WorkflowRunRecord): WorkflowRun => ({
    ...item,
    workflowName: demo.nameOf('workflow', item.workflowId),
    startedByName: item.startedById
      ? demo.nameOf('user', item.startedById)
      : undefined,
  });
  const table = demo.table<WorkflowRun>(
    'workflow-run',
    workflowRunTitle,
    (start, chance) => makeWorkflowRuns(start, chance).map(settle),
  );

  return demoSource<WorkflowRun, WorkflowRunDraft, WorkflowRunRecord>({
    label: 'run',
    table,
    select: selectWorkflowRuns,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'running',
        number: `R-${5_000 + number}`,
        version: 0,
        steps: [],
        values: {},
        depth: 0,
        startedAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canWorkflowRunBecome,
  });
}
