import type { CourseProgress } from './course-progress';
import { COURSE_PROGRESS_STATUSES } from './course-progress-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<CourseProgress>(
  {
    id: text,
    status: oneOf(COURSE_PROGRESS_STATUSES),
    courseId: text,
    courseName: text,
    userId: text,
    userName: text,
    lessonsDone: number,
    lessons: number,
    minutesSpent: number,
    startedAt: moment,
    seenAt: moment,
  },
  {
    score: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCourseProgress(value: unknown): CourseProgress | undefined {
  return read(value);
}
