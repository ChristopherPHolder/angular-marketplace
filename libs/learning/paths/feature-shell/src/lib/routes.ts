import { pagesOf } from '@marketplace/core/kinds/feature';
import { PathsStore } from '@marketplace/learning/paths/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Courses in a good order. */
export const routes = pagesOf(
  {
    domain: 'learning/paths',
    access: 'signed-in',
    store: PathsStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'learning-paths',
      title: 'Learning paths',
      intro: 'Several courses that lead to one goal.',
    },
    {
      page: 'detail',
      name: 'learning-path',
      title: 'Learning path',
    },
  ],
);
