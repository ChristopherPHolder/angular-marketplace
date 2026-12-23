import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Compose a line sheet” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Range',
    schema: {
      fields: [
        {
          name: 'sheetName',
          label: 'Sheet name',
          type: 'text',
          required: true,
        },
        {
          name: 'articleNumbersGroups',
          label: 'Article numbers or groups',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'priceLevel',
          label: 'Price level',
          type: 'choice',
          required: true,
          options: toOptions(['Registered', 'Silver', 'Gold']),
        },
        { name: 'orderBy', label: 'Order by', type: 'date' },
        {
          name: 'showRecommendedRetail',
          label: 'Show recommended retail prices',
          type: 'yes-no',
        },
      ],
    },
  },
];
