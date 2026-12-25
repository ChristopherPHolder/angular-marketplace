import { KindViews } from '@marketplace/core/kinds/util';
import { Workflow, WORKFLOW_KIND } from '@marketplace/entities/workflow/model';
import { WorkflowHighlight } from './workflow-highlight/workflow-highlight';

/** What only workflows have, for the views and pages that all kinds share. */
export const WORKFLOW_VIEWS: KindViews<Workflow> = {
  kind: WORKFLOW_KIND,
  highlight: WorkflowHighlight,
};
