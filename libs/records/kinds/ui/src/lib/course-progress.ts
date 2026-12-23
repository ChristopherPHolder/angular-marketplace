import {
  CourseProgressCard,
  CourseProgressHighlight,
  CourseProgressInspector,
  CourseProgressLabel,
  CourseProgressRow,
  CourseProgressWays,
} from '@marketplace/entities/course-progress/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws progress in courses. */
export const courseProgressViews: RecordViews = {
  input: 'courseProgress',
  inputs: 'courseProgresses',
  ways: CourseProgressWays,
  row: CourseProgressRow,
  card: CourseProgressCard,
  label: CourseProgressLabel,
  inspector: CourseProgressInspector,
  looks: [CourseProgressLabel, CourseProgressHighlight, CourseProgressCard],
};
