import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/automation/home/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** What runs on its own, and what it saves. */
export const routes = pagesOf(
  {
    domain: 'automation/home',
    access: 'permission',
    store: HomeStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'automation-home',
      title: 'Automation home',
      intro: 'What ran today, what failed, and the time it saved.',
    },
  ],
);
