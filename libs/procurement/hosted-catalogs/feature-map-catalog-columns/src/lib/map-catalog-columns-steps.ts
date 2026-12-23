import { FormStep } from '@marketplace/core/forms/util';

/** What “Map catalog columns” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map catalog columns',
    schema: {
      fields: [
        {
          name: 'articleNumberColumn',
          label: 'Article number column',
          type: 'text',
          required: true,
        },
        {
          name: 'nameColumn',
          label: 'Name column',
          type: 'text',
          required: true,
        },
        {
          name: 'priceColumn',
          label: 'Price column',
          type: 'text',
          required: true,
        },
        { name: 'unitColumn', label: 'Unit column', type: 'text' },
        { name: 'categoryColumn', label: 'Category column', type: 'text' },
        {
          name: 'firstRowHeader',
          label: 'First row is a header',
          type: 'yes-no',
        },
      ],
    },
  },
];
