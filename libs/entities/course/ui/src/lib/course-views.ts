import { KindViews } from '@marketplace/core/kinds/util';
import { Course, COURSE_KIND } from '@marketplace/entities/course/model';
import { CourseHighlight } from './course-highlight/course-highlight';

/** What only courses have, for the views and pages that all kinds share. */
export const COURSE_VIEWS: KindViews<Course> = {
  kind: COURSE_KIND,
  highlight: CourseHighlight,
};
