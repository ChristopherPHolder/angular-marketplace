import { FormStep } from '@marketplace/core/forms/util';
import { LEDGER_ENTRY_SIDE_OPTIONS } from '@marketplace/entities/ledger-entry/model';

/** What “Book an entry” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'text', label: 'What it is', type: 'text', required: true },
        { name: 'receipt', label: 'Receipt', type: 'text' },
        {
          name: 'side',
          label: 'Side',
          type: 'choice',
          required: true,
          options: [...LEDGER_ENTRY_SIDE_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'taxRate', label: 'Tax', type: 'number', min: 0, max: 100 },
        { name: 'bookedOn', label: 'Booked on', type: 'date', required: true },
      ],
    },
  },
];
