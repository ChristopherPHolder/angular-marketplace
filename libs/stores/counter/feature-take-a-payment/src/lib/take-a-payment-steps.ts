import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Take a payment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Payment',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'paid',
          label: 'Paid with',
          type: 'choice',
          required: true,
          options: toOptions(['Cash', 'Card', 'Gift card', 'Bank transfer']),
        },
      ],
    },
  },
  {
    name: 'Receipt',
    schema: {
      fields: [
        { name: 'sendByE', label: 'Send by e-mail', type: 'yes-no' },
        {
          name: 'eMailReceipt',
          label: 'E-mail for the receipt',
          type: 'email',
        },
      ],
    },
  },
];
