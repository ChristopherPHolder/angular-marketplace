import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request a card” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Card',
    schema: {
      fields: [
        { name: 'who', label: 'Who is it for?', type: 'text', required: true },
        {
          name: 'monthlyLimit',
          label: 'Monthly limit',
          type: 'number',
          required: true,
          min: 50,
          max: 50000,
        },
        {
          name: 'cardType',
          label: 'Card type',
          type: 'choice',
          options: toOptions(['Physical', 'Virtual']),
        },
      ],
    },
  },
  {
    name: 'Purpose',
    schema: {
      fields: [
        {
          name: 'willBeUsed',
          label: 'What will it be used for?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
