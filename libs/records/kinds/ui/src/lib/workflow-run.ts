import {
  WorkflowRunCard,
  WorkflowRunHighlight,
  WorkflowRunInspector,
  WorkflowRunLabel,
  WorkflowRunRow,
  WorkflowRunWays,
} from '@marketplace/entities/workflow-run/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws runs. */
export const workflowRunViews: RecordViews = {
  input: 'workflowRun',
  inputs: 'workflowRuns',
  ways: WorkflowRunWays,
  row: WorkflowRunRow,
  card: WorkflowRunCard,
  label: WorkflowRunLabel,
  inspector: WorkflowRunInspector,
  looks: [WorkflowRunLabel, WorkflowRunHighlight, WorkflowRunCard],
};
