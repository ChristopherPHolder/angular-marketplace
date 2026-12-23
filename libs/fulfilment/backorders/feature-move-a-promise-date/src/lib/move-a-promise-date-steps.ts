import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Move a promise date” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Date',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'newDeliveryDay',
          label: 'New delivery day',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Supplier late',
            'Damaged on arrival',
            'Recount',
            'Transport delay',
          ]),
        },
      ],
    },
  },
];
