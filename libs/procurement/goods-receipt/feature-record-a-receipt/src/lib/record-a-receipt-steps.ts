import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a receipt” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Delivery',
    schema: {
      fields: [
        {
          name: 'deliveryNoteNumber',
          label: 'Delivery note number',
          type: 'text',
          required: true,
        },
        {
          name: 'received',
          label: 'Received on',
          type: 'date',
          required: true,
        },
        { name: 'complete', label: 'Complete?', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Condition',
    schema: {
      fields: [
        {
          name: 'damagedItems',
          label: 'Damaged items',
          type: 'number',
          min: 0,
          max: 100000,
        },
        { name: 'wrong', label: 'What is wrong?', type: 'long-text' },
      ],
    },
  },
];
