import { FormStep } from '@marketplace/core/forms/util';

/** What “Classify spend” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Classify spend',
    schema: {
      fields: [
        {
          name: 'supplierLineText',
          label: 'Supplier or line text',
          type: 'text',
          required: true,
        },
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'applyPastRecords',
          label: 'Apply to past records',
          type: 'yes-no',
        },
      ],
    },
  },
];
