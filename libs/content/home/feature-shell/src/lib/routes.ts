import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/content/home/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Where the people who write and publish start their day. */
export const routes = pagesOf(
  {
    domain: 'content/home',
    access: 'permission',
    store: HomeStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'content-home',
      title: 'Content home',
      intro: 'What waits for you: things to write, to check and to publish.',
      notes: [
        {
          heading: 'Start here',
          text: 'Take the oldest task first. Somebody is usually waiting for it.',
        },
      ],
    },
  ],
);
