import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Release held orders” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which orders',
    schema: {
      fields: [
        {
          name: 'orderNumbers',
          label: 'Order numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'whyTheyWere',
          label: 'Why they were held',
          type: 'choice',
          required: true,
          options: toOptions([
            'Credit limit',
            'Overdue invoice',
            'Missing address',
            'Price check',
          ]),
        },
      ],
    },
  },
  {
    name: 'Why release now',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
        { name: 'shipNextRun', label: 'Ship on the next run', type: 'yes-no' },
      ],
    },
  },
];
