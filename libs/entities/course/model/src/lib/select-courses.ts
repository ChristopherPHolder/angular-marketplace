import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Course } from './course';

/** From the start, unless asked otherwise. */
export const STANDARD_COURSE_SORT = 'title';

/** The words one is found by. */
export function courseWords(course: Course): string {
  return [course.title, course.summary, course.userName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCourses(
  courses: readonly Course[],
  {
    text = '',
    sort = STANDARD_COURSE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Course> {
  const { items, total } = searchWithin(
    courses,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: courseWords, values: (course) => ({ ...course }), pageSize },
  );
  return { items, total, page, pageSize };
}
