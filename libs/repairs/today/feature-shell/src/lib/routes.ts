import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/repairs/today/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** The workshop today. */
export const routes = pagesOf(
  {
    domain: 'repairs/today',
    access: 'permission',
    store: TodayStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'workshop-today',
      title: 'Workshop today',
      intro: 'What is on the benches, and what was promised for today.',
      notes: [
        {
          heading: 'Promised dates',
          text: 'If a date can’t be kept, tell the customer before the day comes.',
        },
      ],
    },
  ],
);
