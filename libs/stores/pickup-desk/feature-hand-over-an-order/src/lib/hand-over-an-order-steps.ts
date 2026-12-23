import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Hand over an order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Check',
    schema: {
      fields: [
        {
          name: 'orderNumberCode',
          label: 'Order number or code',
          type: 'text',
          required: true,
        },
        {
          name: 'theyProved',
          label: 'How they proved it',
          type: 'choice',
          required: true,
          options: toOptions(['Code', 'ID card', 'E-mail']),
        },
      ],
    },
  },
  {
    name: 'Result',
    schema: {
      fields: [
        {
          name: 'everythingThere',
          label: 'Everything is there',
          type: 'yes-no',
        },
        { name: 'note', label: 'A note', type: 'long-text' },
      ],
    },
  },
];
