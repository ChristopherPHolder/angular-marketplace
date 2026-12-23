import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “New intake request” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'shortTitle',
          label: 'Short title',
          type: 'text',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          options: toOptions(['Goods', 'Service', 'Software', 'Other']),
        },
        {
          name: 'describeNeed',
          label: 'Describe the need',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Frame',
    schema: {
      fields: [
        {
          name: 'estimatedSpend',
          label: 'Estimated spend',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
      ],
    },
  },
];
