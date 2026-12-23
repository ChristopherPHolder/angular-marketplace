import { FormStep } from '@marketplace/core/forms/util';

/** What “Pin listings” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Where',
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
    name: 'How long',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'date' },
        { name: 'until', label: 'Until', type: 'date' },
        {
          name: 'showPickedMark',
          label: 'Show a “picked for you” mark',
          type: 'yes-no',
        },
      ],
    },
  },
];
