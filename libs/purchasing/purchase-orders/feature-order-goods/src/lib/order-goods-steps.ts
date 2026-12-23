import { FormStep } from '@marketplace/core/forms/util';

/** What “Order goods” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Supplier',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        { name: 'neededBy', label: 'Needed by', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'many',
          label: 'How many',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'noteApprover',
          label: 'Note to the approver',
          type: 'long-text',
        },
      ],
    },
  },
];
