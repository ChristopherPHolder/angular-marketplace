import { FormStep } from '@marketplace/core/forms/util';

/** What “Test a conversion” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Test a conversion',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'sizeEntered',
          label: 'Size entered',
          type: 'text',
          required: true,
        },
        {
          name: 'shoppersCountry',
          label: 'Shopper’s country',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
