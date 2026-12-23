import { FormStep } from '@marketplace/core/forms/util';

/** What “Take in an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'fault', label: 'What is wrong', type: 'text', required: true },
        { name: 'diagnosis', label: 'What we found', type: 'long-text' },
        { name: 'warranty', label: 'Under warranty', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'estimate', label: 'Estimate', type: 'number', min: 0 },
        { name: 'cost', label: 'To pay', type: 'number', min: 0 },
        {
          name: 'promisedAt',
          label: 'Promised for',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
