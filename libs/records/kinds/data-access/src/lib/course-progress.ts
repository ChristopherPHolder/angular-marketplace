import {
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
  courseProgressTitle,
} from '@marketplace/entities/course-progress/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load progress in courses, and what is worth knowing about each. */
export const courseProgressData = recordData<CourseProgress>({
  loader: CourseProgressLoader,
  repository: CourseProgressRepository,
  label: 'Progress in a course',
  failed: 'We couldn’t load the progress in courses',
  titleOf: courseProgressTitle,
  sort: '-seenAt',
  statuses: COURSE_PROGRESS_STATUSES,
  choices: { status: COURSE_PROGRESS_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
    { name: 'score', label: 'Quiz result', kind: 'percentage' },
  ],
});
