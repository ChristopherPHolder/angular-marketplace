import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { CourseProgress } from './course-progress';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_COURSE_PROGRESS_SORT = '-seenAt';

/** The words one is found by. */
export function courseProgressWords(courseProgress: CourseProgress): string {
  return [courseProgress.courseName, courseProgress.userName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCourseProgresses(
  courseProgresses: readonly CourseProgress[],
  {
    text = '',
    sort = STANDARD_COURSE_PROGRESS_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<CourseProgress> {
  const { items, total } = searchWithin(
    courseProgresses,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: courseProgressWords,
      values: (courseProgress) => ({ ...courseProgress }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
