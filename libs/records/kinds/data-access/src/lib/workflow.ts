import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
  workflowTitle,
} from '@marketplace/entities/workflow/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load workflows, and what is worth knowing about each. */
export const workflowData = recordData<Workflow>({
  loader: WorkflowLoader,
  repository: WorkflowRepository,
  label: 'Workflow',
  failed: 'We couldn’t load the workflows',
  titleOf: workflowTitle,
  sort: 'name',
  statuses: WORKFLOW_STATUSES,
  choices: {
    status: WORKFLOW_STATUSES,
    kind: WORKFLOW_KIND_OPTIONS,
    team: WORKFLOW_TEAM_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'updatedAt', label: 'Changed', kind: 'date' },
  ],
});
