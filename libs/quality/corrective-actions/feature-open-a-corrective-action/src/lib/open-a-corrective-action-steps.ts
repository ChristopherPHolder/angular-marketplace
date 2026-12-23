import { FormStep } from '@marketplace/core/forms/util';
import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
} from '@marketplace/entities/task/model';

/** What “Open a corrective action” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
        { name: 'aboutId', label: 'About which one', type: 'text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...TASK_KIND_OPTIONS],
        },
        {
          name: 'priority',
          label: 'Priority',
          type: 'choice',
          required: true,
          options: [...TASK_PRIORITY_OPTIONS],
        },
        {
          name: 'aboutKind',
          label: 'About what',
          type: 'choice',
          options: [...TASK_ABOUT_KIND_OPTIONS],
        },
        { name: 'dueAt', label: 'Due', type: 'date', required: true },
      ],
    },
  },
];
