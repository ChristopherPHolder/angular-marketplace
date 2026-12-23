import { FormStep } from '@marketplace/core/forms/util';

/** What “Preview a policy” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Preview a policy',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'dayPurchase', label: 'Day of purchase', type: 'date' },
      ],
    },
  },
];
