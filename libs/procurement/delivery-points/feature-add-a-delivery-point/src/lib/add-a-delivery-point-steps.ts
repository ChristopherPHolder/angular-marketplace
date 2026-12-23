import { FormStep } from '@marketplace/core/forms/util';
import { ADDRESS_USE_OPTIONS } from '@marketplace/entities/address/model';

/** What “Add a delivery point” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'label',
          label: 'Name of this address',
          type: 'text',
          required: true,
        },
        { name: 'recipient', label: 'Recipient', type: 'text', required: true },
        {
          name: 'street',
          label: 'Street and number',
          type: 'text',
          required: true,
          autocomplete: 'street-address',
        },
        { name: 'extra', label: 'Floor, door or company', type: 'text' },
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
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
        { name: 'instructions', label: 'For the driver', type: 'text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'use',
          label: 'Used for',
          type: 'choice',
          required: true,
          options: [...ADDRESS_USE_OPTIONS],
        },
        { name: 'preferred', label: 'Preferred', type: 'yes-no' },
      ],
    },
  },
];
