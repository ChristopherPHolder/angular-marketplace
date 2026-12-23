import { FormStep } from '@marketplace/core/forms/util';

/** What “Copy a price list” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Copy a price list',
    schema: {
      fields: [
        {
          name: 'listCopy',
          label: 'List to copy',
          type: 'text',
          required: true,
        },
        { name: 'newName', label: 'New name', type: 'text', required: true },
        {
          name: 'changeAllPrices',
          label: 'Change all prices by percent',
          type: 'number',
          min: -50,
          max: 100,
        },
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
