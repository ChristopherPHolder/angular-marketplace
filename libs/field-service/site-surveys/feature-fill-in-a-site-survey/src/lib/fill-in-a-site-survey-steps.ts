import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Fill in a site survey” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Place',
    schema: {
      fields: [
        {
          name: 'siteAddress',
          label: 'Site address',
          type: 'text',
          required: true,
        },
        { name: 'floor', label: 'Floor', type: 'number', min: -3, max: 80 },
        { name: 'liftAvailable', label: 'Lift available', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Findings',
    schema: {
      fields: [
        {
          name: 'powerSupply',
          label: 'Power supply',
          type: 'choice',
          required: true,
          options: toOptions(['Adequate', 'Needs upgrade', 'Unknown']),
        },
        { name: 'obstacles', label: 'Obstacles', type: 'long-text' },
      ],
    },
  },
];
