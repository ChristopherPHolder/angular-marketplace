import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request a vendor return” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'supplierName',
          label: 'Supplier name',
          type: 'text',
          required: true,
        },
        {
          name: 'itemNumbersQuantities',
          label: 'Item numbers and quantities',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Ground',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Faulty',
            'Wrong delivery',
            'Overstock agreement',
            'Recall',
          ]),
        },
      ],
    },
  },
];
