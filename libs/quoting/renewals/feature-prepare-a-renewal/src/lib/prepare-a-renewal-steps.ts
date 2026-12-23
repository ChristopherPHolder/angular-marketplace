import { FormStep } from '@marketplace/core/forms/util';

/** What “Prepare a renewal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Prepare a renewal',
    schema: {
      fields: [
        {
          name: 'contractNumber',
          label: 'Contract number',
          type: 'text',
          required: true,
        },
        {
          name: 'termMonths',
          label: 'Term in months',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        {
          name: 'priceChangePercent',
          label: 'Price change in percent',
          type: 'number',
          min: -30,
          max: 50,
        },
        { name: 'sendBy', label: 'Send by', type: 'date', required: true },
      ],
    },
  },
];
