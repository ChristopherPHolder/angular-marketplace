import { FormStep } from '@marketplace/core/forms/util';

/** What “Register a brand” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Register a brand',
    schema: {
      fields: [
        {
          name: 'brandName',
          label: 'Brand name',
          type: 'text',
          required: true,
        },
        {
          name: 'trademarkNumber',
          label: 'Trademark number',
          type: 'text',
          required: true,
        },
        {
          name: 'countryRegistration',
          label: 'Country of registration',
          type: 'text',
          required: true,
        },
        { name: 'website', label: 'Website', type: 'link' },
      ],
    },
  },
];
