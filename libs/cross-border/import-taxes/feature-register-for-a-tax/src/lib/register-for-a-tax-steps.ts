import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Register for a tax” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Register',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'scheme',
          label: 'Scheme',
          type: 'choice',
          required: true,
          options: toOptions([
            'One stop shop',
            'Local registration',
            'Import scheme',
          ]),
        },
      ],
    },
  },
  {
    name: 'Company',
    schema: {
      fields: [
        {
          name: 'companyTaxNumber',
          label: 'Company tax number',
          type: 'text',
          required: true,
        },
        {
          name: 'expectedYearlySales',
          label: 'Expected yearly sales',
          type: 'number',
          min: 0,
          max: 1000000000,
        },
      ],
    },
  },
];
