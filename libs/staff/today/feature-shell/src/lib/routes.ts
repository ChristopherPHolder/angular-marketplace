import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/staff/today/data-access';
import { SHIFT_VIEWS } from '@marketplace/entities/shift/ui';

/** Your day at work. */
export const routes = pagesOf(
  {
    domain: 'staff/today',
    access: 'permission',
    store: TodayStore,
    views: SHIFT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'my-work-day',
      title: 'My work day',
      intro: 'Your shift, your tasks, and what changed since yesterday.',
      notes: [
        {
          heading: 'Arriving late?',
          text: 'Tell your team before the shift starts, so somebody can cover.',
        },
      ],
    },
  ],
);
