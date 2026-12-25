import { COURSE_VIEWS } from '@marketplace/entities/course/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LessonsStore } from '@marketplace/learning/lessons/data-access';

/** One lesson at a time. */
export const routes = pagesOf(
  { domain: 'learning/lessons', access: 'signed-in', store: LessonsStore },
  [
    {
      page: 'detail',
      name: 'lesson',
      title: 'Lesson',
      views: COURSE_VIEWS,
      one: 'course',
      all: 'courses',
    },
  ],
);
