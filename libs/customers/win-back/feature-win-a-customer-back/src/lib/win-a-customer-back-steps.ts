import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Win a customer back” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'offer',
          label: 'What do you offer?',
          type: 'choice',
          required: true,
          options: toOptions(['A voucher', 'Free delivery', 'Just hello']),
        },
        {
          name: 'message',
          label: 'Your message',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
