import { FormStep } from '@marketplace/core/forms/util';

/** What “Arrange instalments” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Arrange instalments',
    schema: {
      fields: [
        {
          name: 'coverNumber',
          label: 'Cover number',
          type: 'text',
          required: true,
        },
        {
          name: 'instalments',
          label: 'Instalments',
          type: 'number',
          required: true,
          min: 2,
          max: 12,
        },
        {
          name: 'firstPayment',
          label: 'First payment',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
