import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record why they left” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record why they left',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Price',
            'Not used',
            'Missing feature',
            'Poor service',
            'Other',
          ]),
        },
        { name: 'theirWords', label: 'In their words', type: 'long-text' },
      ],
    },
  },
];
