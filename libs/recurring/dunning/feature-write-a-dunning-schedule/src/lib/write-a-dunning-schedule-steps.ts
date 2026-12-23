import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a dunning schedule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Retries',
    schema: {
      fields: [
        {
          name: 'firstRetryAfter',
          label: 'First retry after days',
          type: 'number',
          required: true,
          min: 1,
          max: 30,
        },
        {
          name: 'secondRetryAfter',
          label: 'Second retry after days',
          type: 'number',
          min: 1,
          max: 60,
        },
        {
          name: 'pauseAfterDays',
          label: 'Pause after days',
          type: 'number',
          required: true,
          min: 1,
          max: 90,
        },
      ],
    },
  },
  {
    name: 'Messages',
    schema: {
      fields: [
        {
          name: 'tone',
          label: 'Tone',
          type: 'choice',
          options: toOptions(['Friendly', 'Neutral', 'Firm']),
        },
        {
          name: 'includePaymentLink',
          label: 'Include a payment link',
          type: 'yes-no',
        },
      ],
    },
  },
];
