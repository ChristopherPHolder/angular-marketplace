import { FormStep } from '@marketplace/core/forms/util';

/** What “Business check” asks, in the order it asks it. */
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
        {
          name: 'registerNumber',
          label: 'Register number',
          type: 'text',
          required: true,
        },
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'taxNumber', label: 'Tax number', type: 'text' },
      ],
    },
  },
  {
    name: 'Who answers for it',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
        {
          name: 'iMayAct',
          label: 'I may act for this company',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
