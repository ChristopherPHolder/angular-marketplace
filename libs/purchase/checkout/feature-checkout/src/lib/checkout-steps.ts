import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Checkout” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Address',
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
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
      ],
    },
  },
  {
    name: 'Delivery',
    schema: {
      fields: [
        {
          name: 'shouldCome',
          label: 'How should it come?',
          type: 'choice',
          required: true,
          options: toOptions(['Parcel', 'Freight', 'Pickup']),
        },
        { name: 'noteDriver', label: 'Note for the driver', type: 'long-text' },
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
          options: toOptions([
            'Card',
            'Bank transfer',
            'Wallet',
            'Installments',
          ]),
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
