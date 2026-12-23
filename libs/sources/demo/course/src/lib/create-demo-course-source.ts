import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CourseSource } from '@marketplace/entities/course/contract';
import {
  Course,
  CourseDraft,
  canCourseBecome,
  courseTitle,
  selectCourses,
  courseProblem,
} from '@marketplace/entities/course/model';

import { CourseRecord, makeCourses } from './make-courses';

/** Courses that live in memory. What people change stays until the server stops. */
export function createDemoCourseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CourseSource {
  const demo = connection.market(market);

  const settle = (item: CourseRecord): Course => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Course>('course', courseTitle, (start, chance) =>
    makeCourses(start, chance).map(settle),
  );

  return demoSource<Course, CourseDraft, CourseRecord>({
    label: 'course',
    table,
    select: selectCourses,
    begin: (draft, id) => ({ status: 'draft', learners: 0, ...draft, id }),
    settle,

    canBecome: canCourseBecome,
    problem: (after) => courseProblem(after),
  });
}
