import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build an assigned catalog” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build an assigned catalog',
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
          name: 'startFrom',
          label: 'Start from',
          type: 'choice',
          required: true,
          options: toOptions(['All products', 'A category', 'A price list']),
        },
        {
          name: 'hideProductsWithout',
          label: 'Hide products without stock',
          type: 'yes-no',
        },
      ],
    },
  },
];
