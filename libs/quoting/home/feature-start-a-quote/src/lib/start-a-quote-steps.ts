import { FormStep } from '@marketplace/core/forms/util';

/** What “Start a quote” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Customer',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        {
          name: 'contactEMail',
          label: 'Contact e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Offer',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'validUntil',
          label: 'Valid until',
          type: 'date',
          required: true,
        },
        {
          name: 'noteCustomer',
          label: 'Note to the customer',
          type: 'long-text',
        },
      ],
    },
  },
];
