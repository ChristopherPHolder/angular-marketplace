import { pagesOf } from '@marketplace/core/kinds/feature';
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Every course there is. */
export const routes = pagesOf(
  {
    domain: 'learning/catalog',
    access: 'signed-in',
    store: CatalogStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'all-courses',
      title: 'All courses',
      intro: 'Short courses, from the first sale to the tax return.',
    },
    {
      page: 'detail',
      name: 'course-page',
      title: 'Course page',
    },
  ],
);
