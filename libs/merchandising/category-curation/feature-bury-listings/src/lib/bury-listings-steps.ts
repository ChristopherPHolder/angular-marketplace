import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Bury listings” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'categoryName',
          label: 'Category name',
          type: 'text',
          required: true,
        },
        {
          name: 'listingNumbers',
          label: 'Listing numbers',
          type: 'long-text',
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
            'Poor pictures',
            'Slow delivery',
            'Many returns',
            'Out of season',
          ]),
        },
        { name: 'noteSeller', label: 'Note for the seller', type: 'long-text' },
      ],
    },
  },
];
