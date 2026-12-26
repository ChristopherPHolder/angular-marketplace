import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Course,
  COURSE_KIND,
  CourseDraft,
  courseProblem,
} from '@marketplace/entities/course/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CourseRecord, makeCourses } from './make-courses';

/** Courses that live in memory. What people change stays until the server stops. */
export function createDemoCourseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Course, CourseDraft> {
  const demo = connection.market(market);

  const settle = (item: CourseRecord): Course => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(COURSE_KIND, makeCourses, settle);

  return demoSource<Course, CourseDraft, CourseRecord>({
    kind: COURSE_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', learners: 0, ...draft, id }),
    settle,
    problem: (after) => courseProblem(after),
  });
}
