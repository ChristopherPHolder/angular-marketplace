import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a credit note” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a credit note',
    schema: {
      fields: [
        {
          name: 'creditNoteNumber',
          label: 'Credit note number',
          type: 'text',
          required: true,
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        { name: 'dated', label: 'Dated', type: 'date', required: true },
        {
          name: 'vendorReturnNumber',
          label: 'Vendor return number',
          type: 'text',
        },
      ],
    },
  },
];
