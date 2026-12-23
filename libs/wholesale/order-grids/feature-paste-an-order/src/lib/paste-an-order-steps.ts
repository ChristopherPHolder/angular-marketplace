import { FormStep } from '@marketplace/core/forms/util';

/** What “Paste an order” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Paste an order',
    schema: {
      fields: [
        {
          name: 'articleVariantQuantity',
          label: 'Article, variant and quantity on each row',
          type: 'long-text',
          required: true,
        },
        { name: 'reference', label: 'Your reference', type: 'text' },
      ],
    },
  },
];
