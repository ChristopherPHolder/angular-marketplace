import { FormStep } from '@marketplace/core/forms/util';

/** What “Edit a store” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit a store',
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
          name: 'street',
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
        {
          name: 'phone',
          label: 'Phone',
          type: 'phone',
          required: true,
          autocomplete: 'tel',
        },
        { name: 'timeZone', label: 'Time zone', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
        { name: 'services', label: 'What people can do there', type: 'text' },
        {
          name: 'area',
          label: 'Square meters',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'openedAt', label: 'Open since', type: 'date' },
      ],
    },
  },
];
