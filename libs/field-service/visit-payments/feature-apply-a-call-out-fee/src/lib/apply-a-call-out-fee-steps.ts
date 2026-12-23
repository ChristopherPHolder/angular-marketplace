import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Apply a call-out fee” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Apply a call-out fee',
    schema: {
      fields: [
        {
          name: 'visitNumber',
          label: 'Visit number',
          type: 'text',
          required: true,
        },
        {
          name: 'feeAmount',
          label: 'Fee amount',
          type: 'number',
          required: true,
          min: 1,
          max: 1000,
        },
        {
          name: 'whyApplies',
          label: 'Why it applies',
          type: 'choice',
          required: true,
          options: toOptions([
            'Nobody home',
            'No fault found',
            'Outside hours',
          ]),
        },
      ],
    },
  },
];
