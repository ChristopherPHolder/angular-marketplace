import type { WorkflowRun, WorkflowRunStep } from './workflow-run';
import { WORKFLOW_RUN_STATUSES } from './workflow-run-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  record,
  text,
} from './readers';

const readWorkflowRunStep = object<WorkflowRunStep>(
  {
    stepId: text,
    name: text,
    type: text,
    result: text,
    startedAt: moment,
    milliseconds: number,
    attempts: number,
  },
  {
    port: text,
    input: record,
    output: record,
    problem: text,
  },
);

const read = object<WorkflowRun>(
  {
    id: text,
    status: oneOf(WORKFLOW_RUN_STATUSES),
    number: text,
    workflowId: text,
    workflowName: text,
    version: number,
    startedBy: text,
    steps: listOf(readWorkflowRunStep),
    values: record,
    isTest: flag,
    depth: number,
    startedAt: moment,
  },
  {
    startedById: text,
    startedByName: text,
    aboutKind: text,
    aboutId: text,
    aboutName: text,
    problem: text,
    resumeAt: moment,
    finishedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readWorkflowRun(value: unknown): WorkflowRun | undefined {
  return read(value);
}
