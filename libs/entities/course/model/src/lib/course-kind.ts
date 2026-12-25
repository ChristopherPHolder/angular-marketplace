import { describeKind } from '@marketplace/core/kinds/util';

import type { Course } from './course';
import { COURSE_LEVEL_OPTIONS, COURSE_STATUSES } from './course-options';

/** Everything the shared views, pages, stores and sources know about courses. */
export const COURSE_KIND = describeKind<Course>({
  name: 'course',
  plural: 'courses',
  label: 'Course',
  labelMany: 'Courses',
  icon: 'play',
  title: 'title',
  sort: 'title',
  search: ['title', 'summary', 'userName'],
  statuses: COURSE_STATUSES,
  look: {
    image: 'cover',
    subtitle: 'userName',
    amount: 'price',
    facts: ['level', 'learners', 'rating'],
    text: 'summary',
    moment: 'publishedAt',
    highlighted: ['lessons'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'summary', label: 'About', kind: 'long-text' },
    {
      name: 'userId',
      label: 'Taught by',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'cover', label: 'Cover', kind: 'picture', optional: true },
    {
      name: 'level',
      label: 'Level',
      kind: 'choice',
      options: COURSE_LEVEL_OPTIONS,
    },
    { name: 'price', label: 'Price', kind: 'money' },
    {
      name: 'lessons',
      label: 'Lessons',
      kind: 'items',
      fields: [
        { name: 'title', label: 'Title', kind: 'text' },
        { name: 'minutes', label: 'Length', kind: 'number', unit: 'minute' },
      ],
    },
    {
      name: 'rating',
      label: 'Rating',
      kind: 'rating',
      optional: true,
      system: true,
    },
    { name: 'learners', label: 'Learners', kind: 'number', system: true },
    {
      name: 'publishedAt',
      label: 'Published',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
