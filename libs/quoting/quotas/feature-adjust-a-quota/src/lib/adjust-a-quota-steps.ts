import { FormStep } from '@marketplace/core/forms/util';

/** What “Adjust a quota” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adjust a quota',
    schema: {
      fields: [
        { name: 'title', label: 'Goal', type: 'text', required: true },
        { name: 'measure', label: 'Counted in', type: 'text', required: true },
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
