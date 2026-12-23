import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Onboard a trading partner” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Partner',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        {
          name: 'partnerIdentifier',
          label: 'Partner identifier',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Format',
    schema: {
      fields: [
        {
          name: 'standard',
          label: 'Standard',
          type: 'choice',
          required: true,
          options: toOptions(['EDIFACT', 'X12', 'XML invoice']),
        },
        {
          name: 'documents',
          label: 'Documents',
          type: 'choices',
          required: true,
          options: toOptions(['Orders', 'Despatch notices', 'Invoices']),
        },
        {
          name: 'testContactE',
          label: 'Test contact e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
