import { FormStep } from '@marketplace/core/forms/util';

/** What “Fill a collection by rules” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Collection',
    schema: {
      fields: [
        {
          name: 'collectionName',
          label: 'Collection name',
          type: 'text',
          required: true,
        },
        {
          name: 'mostMany',
          label: 'At most how many',
          type: 'number',
          min: 1,
          max: 500,
        },
      ],
    },
  },
  {
    name: 'Conditions',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'lowestPrice',
          label: 'Lowest price',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'highestPrice',
          label: 'Highest price',
          type: 'number',
          min: 0,
          max: 100000,
        },
        { name: 'onlyStock', label: 'Only in stock', type: 'yes-no' },
      ],
    },
  },
];
