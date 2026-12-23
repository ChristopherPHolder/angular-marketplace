import { FormStep } from '@marketplace/core/forms/util';

/** What “Withdraw a claim” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Withdraw a claim',
    schema: {
      fields: [
        {
          name: 'claimWording',
          label: 'Claim wording',
          type: 'text',
          required: true,
        },
        {
          name: 'whyNoLonger',
          label: 'Why it no longer holds',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
