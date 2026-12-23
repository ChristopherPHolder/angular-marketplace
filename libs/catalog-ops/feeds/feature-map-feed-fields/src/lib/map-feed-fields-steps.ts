import { FormStep } from '@marketplace/core/forms/util';

/** What “Map feed fields” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map feed fields',
    schema: {
      fields: [
        {
          name: 'nameField',
          label: 'Name field',
          type: 'text',
          required: true,
        },
        {
          name: 'priceField',
          label: 'Price field',
          type: 'text',
          required: true,
        },
        {
          name: 'stockField',
          label: 'Stock field',
          type: 'text',
          required: true,
        },
        { name: 'identifierField', label: 'Identifier field', type: 'text' },
        {
          name: 'skipRowsWithout',
          label: 'Skip rows without a price',
          type: 'yes-no',
        },
      ],
    },
  },
];
