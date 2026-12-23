import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Hold a payout” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Payout',
    schema: {
      fields: [
        {
          name: 'payoutReference',
          label: 'Payout reference',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Open dispute',
            'Missing tax number',
            'Suspected fraud',
            'Negative balance',
          ]),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        {
          name: 'messageSeller',
          label: 'Message to the seller',
          type: 'long-text',
          required: true,
        },
        { name: 'lookAgain', label: 'Look again on', type: 'date' },
      ],
    },
  },
];
