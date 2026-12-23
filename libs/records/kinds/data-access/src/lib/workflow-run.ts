import {
  WorkflowRunLoader,
  WorkflowRunRepository,
} from '@marketplace/entities/workflow-run/data-access';
import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
  workflowRunTitle,
} from '@marketplace/entities/workflow-run/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load runs, and what is worth knowing about each. */
export const workflowRunData = recordData<WorkflowRun>({
  loader: WorkflowRunLoader,
  repository: WorkflowRunRepository,
  label: 'Run',
  failed: 'We couldn’t load the runs',
  titleOf: workflowRunTitle,
  sort: '-startedAt',
  statuses: WORKFLOW_RUN_STATUSES,
  choices: { status: WORKFLOW_RUN_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
    { name: 'version', label: 'Version', kind: 'number' },
  ],
});
