import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Dispute a surcharge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Charge',
    schema: {
      fields: [
        {
          name: 'invoiceNumber',
          label: 'Invoice number',
          type: 'text',
          required: true,
        },
        {
          name: 'surcharge',
          label: 'Surcharge',
          type: 'choice',
          required: true,
          options: toOptions([
            'Fuel',
            'Oversize',
            'Remote area',
            'Address correction',
          ]),
        },
      ],
    },
  },
  {
    name: 'Argument',
    schema: {
      fields: [
        {
          name: 'amountDispute',
          label: 'Amount in dispute',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'whyWrong',
          label: 'Why it is wrong',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
