import { FormStep } from '@marketplace/core/forms/util';

/** What “Start a project” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'summary', label: 'About', type: 'long-text' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'budget',
          label: 'Budget',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'spent',
          label: 'Spent',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'progress',
          label: 'Done',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'dueAt', label: 'Due', type: 'date', required: true },
      ],
    },
  },
];
