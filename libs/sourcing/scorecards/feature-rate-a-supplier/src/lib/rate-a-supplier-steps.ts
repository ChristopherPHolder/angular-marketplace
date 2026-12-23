import { FormStep } from '@marketplace/core/forms/util';

/** What “Rate a supplier” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rate a supplier',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'time',
          label: 'On time',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        {
          name: 'quality',
          label: 'Quality',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        {
          name: 'communication',
          label: 'Communication',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        { name: 'comment', label: 'Comment', type: 'long-text' },
      ],
    },
  },
];
