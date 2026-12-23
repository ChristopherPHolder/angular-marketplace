import { FormStep } from '@marketplace/core/forms/util';

/** What “Cancel covers in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'coverNumbers',
          label: 'Cover numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'endDay', label: 'End day', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Refund',
    schema: {
      fields: [
        {
          name: 'giveBackUnused',
          label: 'Give back the unused premium',
          type: 'yes-no',
        },
        { name: 'reason', label: 'Reason', type: 'long-text' },
      ],
    },
  },
];
