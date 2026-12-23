import { FormStep } from '@marketplace/core/forms/util';

/** What “Reorder supplies” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reorder supplies',
    schema: {
      fields: [
        { name: 'article', label: 'Article', type: 'text', required: true },
        {
          name: 'quantity',
          label: 'Quantity',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        { name: 'deliver', label: 'Deliver to', type: 'text', required: true },
      ],
    },
  },
];
