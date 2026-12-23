import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Evaluate a proposal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Evaluate a proposal',
    schema: {
      fields: [
        { name: 'bidder', label: 'Bidder', type: 'text', required: true },
        {
          name: 'quality',
          label: 'Quality',
          type: 'number',
          required: true,
          min: 1,
          max: 10,
        },
        {
          name: 'delivery',
          label: 'Delivery',
          type: 'number',
          required: true,
          min: 1,
          max: 10,
        },
        {
          name: 'risk',
          label: 'Risk',
          type: 'choice',
          options: toOptions(['Low', 'Medium', 'High']),
        },
        { name: 'notes', label: 'Notes', type: 'long-text' },
      ],
    },
  },
];
