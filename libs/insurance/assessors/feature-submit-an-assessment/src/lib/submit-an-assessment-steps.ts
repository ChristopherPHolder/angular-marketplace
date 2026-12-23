import { FormStep } from '@marketplace/core/forms/util';

/** What “Submit an assessment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'estimatedDamage',
          label: 'Estimated damage',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
  {
    name: 'Findings',
    schema: {
      fields: [
        {
          name: 'found',
          label: 'What you found',
          type: 'long-text',
          required: true,
        },
        {
          name: 'signsPriorDamage',
          label: 'Signs of prior damage',
          type: 'yes-no',
        },
      ],
    },
  },
];
