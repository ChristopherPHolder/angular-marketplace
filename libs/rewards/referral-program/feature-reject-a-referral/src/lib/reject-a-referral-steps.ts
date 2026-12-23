import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reject a referral” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Referral',
    schema: {
      fields: [
        {
          name: 'referralNumber',
          label: 'Referral number',
          type: 'text',
          required: true,
        },
        {
          name: 'ground',
          label: 'Ground',
          type: 'choice',
          required: true,
          options: toOptions([
            'Same household',
            'Fake account',
            'Order cancelled',
            'Own second account',
          ]),
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'tellMemberWhy',
          label: 'Tell the member why',
          type: 'long-text',
        },
      ],
    },
  },
];
