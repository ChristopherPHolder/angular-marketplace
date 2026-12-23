import { FormStep } from '@marketplace/core/forms/util';

/** What “Apply as a dealer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Your business',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        {
          name: 'taxNumber',
          label: 'Tax number',
          type: 'text',
          required: true,
        },
        { name: 'website', label: 'Website', type: 'link' },
      ],
    },
  },
  {
    name: 'What you want to sell',
    schema: {
      fields: [
        {
          name: 'productGroups',
          label: 'Product groups',
          type: 'long-text',
          required: true,
        },
        {
          name: 'expectedYearlyPurchases',
          label: 'Expected yearly purchases in euro',
          type: 'number',
          min: 1000,
          max: 5000000,
        },
      ],
    },
  },
  {
    name: 'Contact',
    schema: {
      fields: [
        { name: 'name', label: 'Your name', type: 'text', required: true },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
      ],
    },
  },
];
