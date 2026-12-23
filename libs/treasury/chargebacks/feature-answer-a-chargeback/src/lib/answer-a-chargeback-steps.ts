import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Answer a chargeback” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Answer a chargeback',
    schema: {
      fields: [
        {
          name: 'chargebackNumber',
          label: 'Chargeback number',
          type: 'text',
          required: true,
        },
        {
          name: 'position',
          label: 'Position',
          type: 'choice',
          required: true,
          options: toOptions(['Contest', 'Accept']),
        },
        {
          name: 'ourAccount',
          label: 'Our account of it',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
