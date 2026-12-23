import { FormStep } from '@marketplace/core/forms/util';

/** What “Estimate a repair” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Work',
    schema: {
      fields: [
        {
          name: 'broken',
          label: 'What is broken?',
          type: 'long-text',
          required: true,
        },
        { name: 'hours', label: 'Hours', type: 'number', min: 0, max: 200 },
      ],
    },
  },
  {
    name: 'Price',
    schema: {
      fields: [
        { name: 'parts', label: 'Parts', type: 'number', min: 0, max: 100000 },
        {
          name: 'labour',
          label: 'Labour',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'validDays',
          label: 'Valid for days',
          type: 'number',
          required: true,
          min: 1,
          max: 90,
        },
      ],
    },
  },
];
