import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Review a payment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Review a payment',
    schema: {
      fields: [
        {
          name: 'suspectPaymentReference',
          label: 'Suspect payment reference',
          type: 'text',
          required: true,
        },
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Genuine', 'Fraud', 'Ask the buyer']),
        },
        { name: 'signsSaw', label: 'Signs you saw', type: 'long-text' },
      ],
    },
  },
];
