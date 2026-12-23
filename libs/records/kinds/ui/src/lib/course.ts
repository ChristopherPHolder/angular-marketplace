import {
  CourseCard,
  CourseHighlight,
  CourseInspector,
  CourseLabel,
  CourseRow,
  CourseTile,
  CourseWays,
} from '@marketplace/entities/course/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws courses. */
export const courseViews: RecordViews = {
  input: 'course',
  inputs: 'courses',
  ways: CourseWays,
  row: CourseRow,
  card: CourseCard,
  label: CourseLabel,
  inspector: CourseInspector,
  looks: [CourseLabel, CourseHighlight, CourseCard, CourseTile],
};
