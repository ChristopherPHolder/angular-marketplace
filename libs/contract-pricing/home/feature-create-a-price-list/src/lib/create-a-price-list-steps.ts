import { FormStep } from '@marketplace/core/forms/util';

/** What “Create a price list” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a price list',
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
          name: 'discount',
          label: 'Off the list price',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
