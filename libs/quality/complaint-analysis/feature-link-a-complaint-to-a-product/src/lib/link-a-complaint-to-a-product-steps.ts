import { FormStep } from '@marketplace/core/forms/util';

/** What “Link a complaint to a product” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Link a complaint to a product',
    schema: {
      fields: [
        {
          name: 'complaintNumber',
          label: 'Complaint number',
          type: 'text',
          required: true,
        },
        {
          name: 'articleNumber',
          label: 'Article number',
          type: 'text',
          required: true,
        },
        { name: 'batchIfKnown', label: 'Batch if known', type: 'text' },
      ],
    },
  },
];
