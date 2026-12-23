import { FormStep } from '@marketplace/core/forms/util';

/** What “Credit a seller” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
          name: 'creditEuro',
          label: 'Credit in euro',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reasonNote',
          label: 'Reason on the note',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
