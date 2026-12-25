import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupportDeskStore } from '@marketplace/operations/support-desk/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Helping people. */
export const routes = pagesOf(
  {
    domain: 'operations/support-desk',
    access: 'permission',
    isAlwaysOn: true,
    store: SupportDeskStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'case-queue',
      title: 'Case queue',
      intro: 'Whoever waits longest comes first.',
    },
    {
      page: 'detail',
      name: 'case',
      title: 'Case',
    },
    {
      page: 'own-list',
      name: 'reply-templates',
      title: 'Reply templates',
      intro: 'Good answers, ready to use.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'topic', label: 'Topic', type: 'text' },
        { name: 'used', label: 'Used', type: 'number' },
        { name: 'changed', label: 'Changed', type: 'date' },
      ],
    },
  ],
);
