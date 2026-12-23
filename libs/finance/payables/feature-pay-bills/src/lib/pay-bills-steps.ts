import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pay bills” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Choose',
    schema: {
      fields: [
        { name: 'dueUntil', label: 'Due until', type: 'date', required: true },
        { name: 'onlyDiscount', label: 'Only with discount', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Pay',
    schema: {
      fields: [
        {
          name: 'fromAccount',
          label: 'From account',
          type: 'choice',
          required: true,
          options: toOptions(['Main account', 'Savings', 'Tax account']),
        },
        {
          name: 'dayPayment',
          label: 'Day of payment',
          type: 'date',
          required: true,
        },
        { name: 'noteBank', label: 'Note for the bank', type: 'text' },
      ],
    },
  },
];
