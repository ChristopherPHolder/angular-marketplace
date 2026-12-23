import { FormStep } from '@marketplace/core/forms/util';

/** What “Share a forecast” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Share a forecast',
    schema: {
      fields: [
        {
          name: 'supplierShare',
          label: 'Supplier to share with',
          type: 'text',
          required: true,
        },
        {
          name: 'monthsAhead',
          label: 'Months ahead',
          type: 'number',
          required: true,
          min: 1,
          max: 24,
        },
        { name: 'includePrices', label: 'Include prices', type: 'yes-no' },
        { name: 'coverNote', label: 'Cover note', type: 'long-text' },
      ],
    },
  },
];
