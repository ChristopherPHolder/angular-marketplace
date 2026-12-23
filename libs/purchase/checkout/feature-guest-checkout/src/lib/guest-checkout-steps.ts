import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Guest checkout” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'You',
    schema: {
      fields: [
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
      ],
    },
  },
  {
    name: 'Address',
    schema: {
      fields: [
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
    name: 'Payment',
    schema: {
      fields: [
        {
          name: 'wantPay',
          label: 'How do you want to pay?',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Bank transfer', 'Wallet']),
        },
        {
          name: 'iAgreeTerms',
          label: 'I agree to the terms',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
