import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build an assortment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan',
    schema: {
      fields: [
        {
          name: 'namePlan',
          label: 'Name of the plan',
          type: 'text',
          required: true,
        },
        {
          name: 'season',
          label: 'Season',
          type: 'choice',
          required: true,
          options: toOptions(['Spring', 'Summer', 'Autumn', 'Winter']),
        },
      ],
    },
  },
  {
    name: 'Ranges',
    schema: {
      fields: [
        {
          name: 'whichRanges',
          label: 'Which ranges',
          type: 'long-text',
          required: true,
        },
        {
          name: 'manyItems',
          label: 'How many items',
          type: 'number',
          min: 1,
          max: 10000,
        },
        {
          name: 'targetMarginPercent',
          label: 'Target margin in percent',
          type: 'number',
          min: 1,
          max: 90,
        },
      ],
    },
  },
];
