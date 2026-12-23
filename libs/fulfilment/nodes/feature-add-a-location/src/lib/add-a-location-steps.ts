import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a location” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Place',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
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
        { name: 'country', label: 'Country', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Running',
    schema: {
      fields: [
        { name: 'whoManages', label: 'Who manages it', type: 'text' },
        {
          name: 'dailyCapacityParcels',
          label: 'Daily capacity in parcels',
          type: 'number',
          min: 1,
          max: 100000,
        },
        { name: 'openingDate', label: 'Opening date', type: 'date' },
      ],
    },
  },
];
