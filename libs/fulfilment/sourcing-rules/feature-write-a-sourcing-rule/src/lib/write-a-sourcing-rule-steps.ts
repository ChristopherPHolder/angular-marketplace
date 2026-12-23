import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a sourcing rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule',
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
          name: 'prefer',
          label: 'Prefer',
          type: 'choice',
          required: true,
          options: toOptions([
            'Nearest place',
            'Cheapest parcel',
            'Oldest stock',
            'Fewest parcels',
          ]),
        },
      ],
    },
  },
  {
    name: 'Scope',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text' },
        {
          name: 'aboveOrderValue',
          label: 'Above order value',
          type: 'number',
          min: 0,
          max: 100000,
        },
      ],
    },
  },
];
