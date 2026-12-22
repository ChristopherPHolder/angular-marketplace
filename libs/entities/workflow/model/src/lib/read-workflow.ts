import type { Workflow, WorkflowVersion } from './workflow';
import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
} from './workflow-options';
import { listOf, moment, number, object, oneOf, record, text } from './readers';

const readWorkflowVersion = object<WorkflowVersion>(
  {
    number: number,
    note: text,
    publishedById: text,
    publishedByName: text,
    publishedAt: moment,
    definition: record,
  },
  {},
);

const read = object<Workflow>(
  {
    id: text,
    status: oneOf(WORKFLOW_STATUSES),
    name: text,
    kind: oneOf(WORKFLOW_KIND_OPTIONS),
    team: oneOf(WORKFLOW_TEAM_OPTIONS),
    ownerId: text,
    ownerName: text,
    definition: record,
    limitPerHour: number,
    minutesSaved: number,
    version: number,
    versions: listOf(readWorkflowVersion),
    runs: number,
    successRate: number,
    updatedAt: moment,
  },
  {
    purpose: text,
    trigger: text,
    lastRunAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readWorkflow(value: unknown): Workflow | undefined {
  return read(value);
}
