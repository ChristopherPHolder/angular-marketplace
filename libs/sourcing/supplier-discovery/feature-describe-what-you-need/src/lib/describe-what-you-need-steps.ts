import { FormStep } from '@marketplace/core/forms/util';

/** What “Describe what you need” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Need',
    schema: {
      fields: [
        {
          name: 'need',
          label: 'What do you need?',
          type: 'long-text',
          required: true,
        },
        { name: 'region', label: 'Region', type: 'text' },
        {
          name: 'yearlyVolume',
          label: 'Yearly volume',
          type: 'number',
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
  {
    name: 'Demands',
    schema: {
      fields: [
        {
          name: 'certificationsRequired',
          label: 'Certifications required',
          type: 'text',
        },
        {
          name: 'deliveryWithinDays',
          label: 'Delivery within days',
          type: 'number',
          min: 1,
          max: 365,
        },
      ],
    },
  },
];
