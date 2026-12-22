import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Buy a gift card” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Amount',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 10,
          max: 500,
        },
        {
          name: 'picture',
          label: 'Picture',
          type: 'choice',
          options: toOptions(['Confetti', 'Flowers', 'Stars', 'Plain']),
        },
      ],
    },
  },
  {
    name: 'For whom',
    schema: {
      fields: [
        {
          name: 'theirName',
          label: 'Their name',
          type: 'text',
          required: true,
        },
        {
          name: 'theirEMail',
          label: 'Their e-mail',
          type: 'email',
          required: true,
        },
        { name: 'message', label: 'Your message', type: 'long-text' },
        { name: 'send', label: 'Send it on', type: 'date' },
      ],
    },
  },
];
