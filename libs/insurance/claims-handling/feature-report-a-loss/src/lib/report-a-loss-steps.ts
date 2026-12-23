import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a loss” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Loss',
    schema: {
      fields: [
        {
          name: 'coverNumber',
          label: 'Cover number',
          type: 'text',
          required: true,
        },
        {
          name: 'dayHappened',
          label: 'Day it happened',
          type: 'date',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Damage', 'Theft', 'Loss', 'Breakdown']),
        },
      ],
    },
  },
  {
    name: 'Story',
    schema: {
      fields: [
        {
          name: 'happened',
          label: 'What happened',
          type: 'long-text',
          required: true,
        },
        {
          name: 'estimatedCost',
          label: 'Estimated cost',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
