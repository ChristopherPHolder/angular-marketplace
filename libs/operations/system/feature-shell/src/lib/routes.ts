import { pagesOf } from '@marketplace/core/kinds/feature';
import { SystemStore } from '@marketplace/operations/system/data-access';

/** Whether everything runs. */
export const routes = pagesOf(
  {
    domain: 'operations/system',
    access: 'permission',
    isAlwaysOn: true,
    store: SystemStore,
  },
  [
    {
      page: 'own-list',
      name: 'service-status',
      title: 'Service status',
      intro: 'What runs, and what doesn’t.',
      columns: [
        { name: 'service', label: 'Service', type: 'text' },
        { name: 'state', label: 'State', type: 'text' },
        { name: 'answers', label: 'Answers in', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
      ],
    },
    {
      page: 'own-list',
      name: 'background-jobs',
      title: 'Background jobs',
      intro: 'What works while nobody looks.',
      columns: [
        { name: 'job', label: 'Job', type: 'text' },
        { name: 'lastRun', label: 'Last run', type: 'date' },
        { name: 'took', label: 'Took', type: 'text' },
        { name: 'wentWell', label: 'Went well', type: 'yes' },
      ],
    },
  ],
);
