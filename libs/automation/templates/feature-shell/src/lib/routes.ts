import { pagesOf } from '@marketplace/core/kinds/feature';
import { TemplatesStore } from '@marketplace/automation/templates/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** Workflows ready to copy. */
export const routes = pagesOf(
  {
    domain: 'automation/templates',
    access: 'permission',
    store: TemplatesStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'workflow-templates',
      title: 'Workflow templates',
      intro: 'Good starting points, for the jobs that come up every week.',
    },
    {
      page: 'detail',
      name: 'workflow-template',
      title: 'Workflow template',
    },
  ],
);
