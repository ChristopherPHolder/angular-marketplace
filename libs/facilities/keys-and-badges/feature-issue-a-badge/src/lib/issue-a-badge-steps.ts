import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Issue a badge” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Issue a badge',
    schema: {
      fields: [
        {
          name: 'holderName',
          label: 'Holder name',
          type: 'text',
          required: true,
        },
        {
          name: 'badgeNumber',
          label: 'Badge number',
          type: 'text',
          required: true,
        },
        {
          name: 'accessLevel',
          label: 'Access level',
          type: 'choice',
          required: true,
          options: toOptions(['Office', 'Warehouse', 'Everywhere']),
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
