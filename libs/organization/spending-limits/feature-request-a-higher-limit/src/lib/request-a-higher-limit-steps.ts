import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a higher limit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a higher limit',
    schema: {
      fields: [
        {
          name: 'limitConcerned',
          label: 'Limit concerned',
          type: 'text',
          required: true,
        },
        {
          name: 'newAmount',
          label: 'New amount',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        { name: 'until', label: 'Until', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
