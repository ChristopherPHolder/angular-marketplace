import type { Course, CourseLesson } from './course';
import { COURSE_LEVEL_OPTIONS, COURSE_STATUSES } from './course-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readCourseLesson = object<CourseLesson>(
  {
    title: text,
    minutes: number,
  },
  {},
);

const read = object<Course>(
  {
    id: text,
    status: oneOf(COURSE_STATUSES),
    title: text,
    summary: text,
    userId: text,
    userName: text,
    level: oneOf(COURSE_LEVEL_OPTIONS),
    price: money,
    lessons: listOf(readCourseLesson),
    learners: number,
  },
  {
    cover: picture,
    rating: number,
    publishedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCourse(value: unknown): Course | undefined {
  return read(value);
}
