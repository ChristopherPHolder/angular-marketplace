import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/learning/home/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Learning to sell, buy and run a business here. */
export const routes = pagesOf(
  {
    domain: 'learning/home',
    access: 'signed-in',
    store: HomeStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'learning-home',
      title: 'Learning home',
      intro: 'What you were doing, and what is new to learn.',
    },
  ],
);
