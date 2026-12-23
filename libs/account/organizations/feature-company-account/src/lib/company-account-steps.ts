import { FormStep } from '@marketplace/core/forms/util';

/** What “Company account” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Company',
    schema: {
      fields: [
        {
          name: 'companyName',
          label: 'Company name',
          type: 'text',
          required: true,
        },
        { name: 'taxNumber', label: 'Tax number', type: 'text' },
        {
          name: 'manyPeopleWill',
          label: 'How many people will buy?',
          type: 'number',
          min: 1,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Invoices',
    schema: {
      fields: [
        {
          name: 'eMailInvoices',
          label: 'E-mail for invoices',
          type: 'email',
          required: true,
        },
        {
          name: 'streetNumber',
          label: 'Street and number',
          type: 'text',
          required: true,
          autocomplete: 'street-address',
        },
        {
          name: 'postalCode',
          label: 'Postal code',
          type: 'text',
          required: true,
          autocomplete: 'postal-code',
        },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          required: true,
          autocomplete: 'address-level2',
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        {
          name: 'approveOrdersAbove',
          label: 'Approve orders above',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        { name: 'whoApproves', label: 'Who approves?', type: 'email' },
      ],
    },
  },
];
