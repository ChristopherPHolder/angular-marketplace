import { FormStep } from '@marketplace/core/forms/util';

/** What “Flag a disruption” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Flag a disruption',
    schema: {
      fields: [
        {
          name: 'happened',
          label: 'What happened?',
          type: 'text',
          required: true,
        },
        {
          name: 'whoAffected',
          label: 'Who is affected',
          type: 'long-text',
          required: true,
        },
        {
          name: 'expectedExtraDays',
          label: 'Expected extra days',
          type: 'number',
          min: 0,
          max: 365,
        },
      ],
    },
  },
];
