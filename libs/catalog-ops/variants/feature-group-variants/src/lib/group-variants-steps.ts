import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Group variants” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Group variants',
    schema: {
      fields: [
        {
          name: 'familyName',
          label: 'Family name',
          type: 'text',
          required: true,
        },
        {
          name: 'productNumbersOne',
          label: 'Product numbers, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'differBy',
          label: 'Differ by',
          type: 'choice',
          required: true,
          options: toOptions(['Size', 'Colour', 'Size and colour', 'Capacity']),
        },
      ],
    },
  },
];
