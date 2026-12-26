import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/compliance/today/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** The duties of today. */
export const routes = pagesOf(
  {
    domain: 'compliance/today',
    access: 'permission',
    store: TodayStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'compliance-today',
      title: 'Compliance today',
      intro: 'What is due, what is late, and what was reported.',
      notes: [
        {
          heading: 'If something leaked',
          text: 'Report a data incident at once. The clock runs from the moment somebody noticed.',
        },
      ],
    },
  ],
);
