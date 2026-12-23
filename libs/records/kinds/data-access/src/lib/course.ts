import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import {
  COURSE_LEVEL_OPTIONS,
  COURSE_STATUSES,
  Course,
  courseTitle,
} from '@marketplace/entities/course/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load courses, and what is worth knowing about each. */
export const courseData = recordData<Course>({
  loader: CourseLoader,
  repository: CourseRepository,
  label: 'Course',
  failed: 'We couldn’t load the courses',
  titleOf: courseTitle,
  sort: 'title',
  statuses: COURSE_STATUSES,
  choices: { status: COURSE_STATUSES, level: COURSE_LEVEL_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'level', label: 'Level', kind: 'choice' },
  ],
});
