import { KindViews } from '@marketplace/core/kinds/util';
import {
  WorkflowRun,
  WORKFLOW_RUN_KIND,
} from '@marketplace/entities/workflow-run/model';
import { WorkflowRunHighlight } from './workflow-run-highlight/workflow-run-highlight';

/** What only runs have, for the views and pages that all kinds share. */
export const WORKFLOW_RUN_VIEWS: KindViews<WorkflowRun> = {
  kind: WORKFLOW_RUN_KIND,
  highlight: WorkflowRunHighlight,
};
