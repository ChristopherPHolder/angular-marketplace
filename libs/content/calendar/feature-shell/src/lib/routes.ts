import { pagesOf } from '@marketplace/core/kinds/feature';
import { CalendarStore } from '@marketplace/content/calendar/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** When what gets published. */
export const routes = pagesOf(
  {
    domain: 'content/calendar',
    access: 'permission',
    store: CalendarStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'content-calendar',
      title: 'Content calendar',
      intro: 'What is planned, what is late, and what went out.',
      notes: [
        {
          heading: 'A good rhythm',
          text: 'Two pieces a week that are kept beat five that slip.',
        },
      ],
    },
  ],
);
