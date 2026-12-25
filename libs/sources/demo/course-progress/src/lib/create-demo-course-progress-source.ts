import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  COURSE_PROGRESS_KIND,
  CourseProgress,
  CourseProgressDraft,
  courseProgressProblem,
} from '@marketplace/entities/course-progress/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  CourseProgressRecord,
  makeCourseProgresses,
} from './make-course-progresses';

/** Progress in courses that live in memory. What people change stays until the server stops. */
export function createDemoCourseProgressSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<CourseProgress, CourseProgressDraft> {
  const demo = connection.market(market);

  const settle = (item: CourseProgressRecord): CourseProgress => ({
    ...item,
    courseName: demo.nameOf('course', item.courseId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(
    COURSE_PROGRESS_KIND,
    makeCourseProgresses,
    settle,
  );

  return demoSource<CourseProgress, CourseProgressDraft, CourseProgressRecord>({
    kind: COURSE_PROGRESS_KIND,
    table,
    begin: (draft, id) => ({
      status: 'started',
      startedAt: demo.at(0),
      seenAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    problem: (after) => courseProgressProblem(after),
  });
}
