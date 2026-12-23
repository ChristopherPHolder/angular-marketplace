import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a supplier commitment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a supplier commitment',
    schema: {
      fields: [
        {
          name: 'committingSupplier',
          label: 'Committing supplier',
          type: 'text',
          required: true,
        },
        {
          name: 'itemPromised',
          label: 'Item promised',
          type: 'text',
          required: true,
        },
        {
          name: 'unitsPromised',
          label: 'Units promised',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        {
          name: 'byWhichDate',
          label: 'By which date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
