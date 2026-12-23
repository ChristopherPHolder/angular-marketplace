import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide on a risk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Risk',
    schema: {
      fields: [
        {
          name: 'referralNumber',
          label: 'Referral number',
          type: 'text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Accept with surcharge', 'Decline']),
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'surchargePercent',
          label: 'Surcharge in percent',
          type: 'number',
          min: 0,
          max: 300,
        },
        { name: 'condition', label: 'Condition', type: 'long-text' },
      ],
    },
  },
];
