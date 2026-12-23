import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change a dealer level” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dealer',
    schema: {
      fields: [
        {
          name: 'dealerNumber',
          label: 'Dealer number',
          type: 'text',
          required: true,
        },
        {
          name: 'newLevel',
          label: 'New level',
          type: 'choice',
          required: true,
          options: toOptions(['Registered', 'Silver', 'Gold', 'Flagship']),
        },
      ],
    },
  },
  {
    name: 'When and why',
    schema: {
      fields: [
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        {
          name: 'reasonChange',
          label: 'Reason for the change',
          type: 'long-text',
          required: true,
        },
        {
          name: 'tellDealerBy',
          label: 'Tell the dealer by e-mail',
          type: 'yes-no',
        },
      ],
    },
  },
];
