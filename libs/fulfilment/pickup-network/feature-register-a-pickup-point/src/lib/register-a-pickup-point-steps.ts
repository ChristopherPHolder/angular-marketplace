import { FormStep } from '@marketplace/core/forms/util';

/** What “Register a pickup point” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Place',
    schema: {
      fields: [
        {
          name: 'nameBusiness',
          label: 'Name of the business',
          type: 'text',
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
    name: 'Space',
    schema: {
      fields: [
        {
          name: 'parcelsCanHold',
          label: 'Parcels it can hold',
          type: 'number',
          required: true,
          min: 5,
          max: 1000,
        },
        { name: 'openSundays', label: 'Open on Sundays', type: 'yes-no' },
      ],
    },
  },
];
