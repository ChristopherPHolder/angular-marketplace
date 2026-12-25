import { describeKind } from '@marketplace/core/kinds/util';

import type { Training } from './training';
import { TRAINING_STATUSES, TRAINING_TOPIC_OPTIONS } from './training-options';

/** Everything the shared views, pages, stores and sources know about trainings. */
export const TRAINING_KIND = describeKind<Training>({
  name: 'training',
  plural: 'trainings',
  label: 'Training',
  labelMany: 'Trainings',
  icon: 'shield',
  title: 'title',
  sort: 'dueAt',
  search: ['title', 'userName', 'trainer'],
  statuses: TRAINING_STATUSES,
  way: ['open', 'booked', 'passed'],
  look: {
    image: 'picture',
    subtitle: 'userName',
    facts: ['topic', 'hours', 'dueAt'],
    moment: 'dueAt',
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'topic',
      label: 'Topic',
      kind: 'choice',
      options: TRAINING_TOPIC_OPTIONS,
    },
    { name: 'trainer', label: 'Held by', kind: 'text', optional: true },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    { name: 'hours', label: 'Takes', kind: 'number', unit: 'hour' },
    { name: 'required', label: 'Required', kind: 'flag' },
    { name: 'dueAt', label: 'Due', kind: 'date' },
    { name: 'passedAt', label: 'Passed', kind: 'date', optional: true },
    { name: 'validMonths', label: 'Valid for', kind: 'number', unit: 'month' },
  ],
});
