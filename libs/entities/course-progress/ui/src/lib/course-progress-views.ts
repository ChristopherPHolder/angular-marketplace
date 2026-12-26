import { KindViews } from '@marketplace/core/kinds/util';
import {
  CourseProgress,
  COURSE_PROGRESS_KIND,
} from '@marketplace/entities/course-progress/model';
import { CourseProgressHighlight } from './course-progress-highlight/course-progress-highlight';

/** What only progress in courses have, for the views and pages that all kinds share. */
export const COURSE_PROGRESS_VIEWS: KindViews<CourseProgress> = {
  kind: COURSE_PROGRESS_KIND,
  highlight: CourseProgressHighlight,
};
