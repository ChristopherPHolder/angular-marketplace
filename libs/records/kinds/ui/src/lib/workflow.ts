import {
  WorkflowCard,
  WorkflowHighlight,
  WorkflowInspector,
  WorkflowLabel,
  WorkflowRow,
  WorkflowWays,
} from '@marketplace/entities/workflow/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws workflows. */
export const workflowViews: RecordViews = {
  input: 'workflow',
  inputs: 'workflows',
  ways: WorkflowWays,
  row: WorkflowRow,
  card: WorkflowCard,
  label: WorkflowLabel,
  inspector: WorkflowInspector,
  looks: [WorkflowLabel, WorkflowHighlight, WorkflowCard],
};
