import { FormStep } from '@marketplace/core/forms/util';

/** What “Make a trade-in offer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Make a trade-in offer',
    schema: {
      fields: [
        {
          name: 'customerName',
          label: 'Customer name',
          type: 'text',
          required: true,
        },
        {
          name: 'theyBringBack',
          label: 'What they bring back',
          type: 'text',
          required: true,
        },
        {
          name: 'creditOffered',
          label: 'Credit offered',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
