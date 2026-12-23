import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a placement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Spot',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'page',
          label: 'Page',
          type: 'choice',
          required: true,
          options: toOptions(['Landing', 'Category', 'Listing', 'Basket']),
        },
      ],
    },
  },
  {
    name: 'Content',
    schema: {
      fields: [
        { name: 'audience', label: 'Audience', type: 'text', required: true },
        {
          name: 'theySeeInstead',
          label: 'What they see instead',
          type: 'long-text',
          required: true,
        },
        {
          name: 'keepComparisonGroup',
          label: 'Keep a comparison group',
          type: 'yes-no',
        },
      ],
    },
  },
];
