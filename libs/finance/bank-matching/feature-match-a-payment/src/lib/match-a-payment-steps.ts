import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Match a payment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Payment',
    schema: {
      fields: [
        { name: 'whoPaid', label: 'Who paid?', type: 'text', required: true },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'dayArrived',
          label: 'Day it arrived',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Invoice',
    schema: {
      fields: [
        {
          name: 'invoiceNumber',
          label: 'Invoice number',
          type: 'text',
          required: true,
        },
        {
          name: 'ifNotFull',
          label: 'What if it is not the full amount?',
          type: 'choice',
          options: toOptions([
            'Keep the rest open',
            'Write off the rest',
            'Ask the customer',
          ]),
        },
      ],
    },
  },
];
