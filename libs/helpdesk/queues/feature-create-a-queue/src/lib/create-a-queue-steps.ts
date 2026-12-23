import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a queue” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a queue',
    schema: {
      fields: [
        {
          name: 'queueName',
          label: 'Queue name',
          type: 'text',
          required: true,
        },
        {
          name: 'topic',
          label: 'Topic',
          type: 'choice',
          required: true,
          options: toOptions([
            'Account',
            'Order',
            'Payment',
            'Listing',
            'Other',
          ]),
        },
        {
          name: 'longestWaitHours',
          label: 'Longest wait in hours',
          type: 'number',
          min: 1,
          max: 168,
        },
      ],
    },
  },
];
