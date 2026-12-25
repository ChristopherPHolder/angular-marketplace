import { describeKind } from '@marketplace/core/kinds/util';

import type { CourseProgress } from './course-progress';
import { COURSE_PROGRESS_STATUSES } from './course-progress-options';

/** Everything the shared views, pages, stores and sources know about progress in courses. */
export const COURSE_PROGRESS_KIND = describeKind<CourseProgress>({
  name: 'course-progress',
  plural: 'course-progresses',
  label: 'Progress in a course',
  labelMany: 'Progress in courses',
  icon: 'chart',
  title: '{courseName}: {userName}',
  sort: '-seenAt',
  search: ['courseName', 'userName'],
  statuses: COURSE_PROGRESS_STATUSES,
  look: {
    subtitle: 'userName',
    facts: ['courseName', 'minutesSpent', 'seenAt'],
    moment: 'seenAt',
  },
  fields: [
    {
      name: 'courseId',
      label: 'Course',
      kind: 'reference',
      to: 'course',
      nameField: 'courseName',
    },
    {
      name: 'userId',
      label: 'Learner',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'lessonsDone', label: 'Lessons done', kind: 'number' },
    { name: 'lessons', label: 'Lessons', kind: 'number' },
    { name: 'score', label: 'Quiz result', kind: 'percentage', optional: true },
    {
      name: 'minutesSpent',
      label: 'Time spent',
      kind: 'number',
      unit: 'minute',
    },
    { name: 'startedAt', label: 'Started', kind: 'date', system: true },
    { name: 'seenAt', label: 'Last looked', kind: 'date', system: true },
  ],
});
