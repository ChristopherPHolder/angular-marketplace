import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CourseProgressSource } from '@marketplace/entities/course-progress/contract';
import {
  CourseProgress,
  CourseProgressDraft,
  canCourseProgressBecome,
  courseProgressTitle,
  selectCourseProgresses,
  courseProgressProblem,
} from '@marketplace/entities/course-progress/model';

import {
  CourseProgressRecord,
  makeCourseProgresses,
} from './make-course-progresses';

/** Progress in courses that live in memory. What people change stays until the server stops. */
export function createDemoCourseProgressSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CourseProgressSource {
  const demo = connection.market(market);

  const settle = (item: CourseProgressRecord): CourseProgress => ({
    ...item,
    courseName: demo.nameOf('course', item.courseId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<CourseProgress>(
    'course-progress',
    courseProgressTitle,
    (start, chance) => makeCourseProgresses(start, chance).map(settle),
  );

  return demoSource<CourseProgress, CourseProgressDraft, CourseProgressRecord>({
    label: 'progress in a course',
    table,
    select: selectCourseProgresses,
    begin: (draft, id) => ({
      status: 'started',
      startedAt: demo.at(0),
      seenAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canCourseProgressBecome,
    problem: (after) => courseProgressProblem(after),
  });
}
