import { FormStep } from '@marketplace/core/forms/util';

/** What “Start an initiative” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Goal', type: 'text', required: true },
        { name: 'measure', label: 'Counted in', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'target',
          label: 'Target',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'current',
          label: 'So far',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'dueAt', label: 'Until', type: 'date', required: true },
      ],
    },
  },
];
