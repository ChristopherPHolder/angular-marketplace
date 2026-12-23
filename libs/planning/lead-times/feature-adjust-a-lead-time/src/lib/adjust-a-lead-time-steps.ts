import { FormStep } from '@marketplace/core/forms/util';

/** What “Adjust a lead time” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adjust a lead time',
    schema: {
      fields: [
        {
          name: 'supplierConcerned',
          label: 'Supplier concerned',
          type: 'text',
          required: true,
        },
        { name: 'itemGroup', label: 'Item group', type: 'text' },
        {
          name: 'daysFromOrder',
          label: 'Days from order to door',
          type: 'number',
          required: true,
          min: 1,
          max: 400,
        },
      ],
    },
  },
];
