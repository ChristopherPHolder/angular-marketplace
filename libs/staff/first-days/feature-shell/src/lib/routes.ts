import { pagesOf } from '@marketplace/core/kinds/feature';
import { FirstDaysStore } from '@marketplace/staff/first-days/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Starting well in a new job. */
export const routes = pagesOf(
  {
    domain: 'staff/first-days',
    access: 'permission',
    store: FirstDaysStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'first-days',
      title: 'First days',
      intro: 'What is planned for people who just started.',
      notes: [
        {
          heading: 'For the first morning',
          text: 'Name one person who answers questions, and put lunch in the calendar.',
        },
      ],
    },
    {
      page: 'detail',
      name: 'first-days-plan',
      title: 'First days plan',
    },
  ],
);
