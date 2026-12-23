import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exclude an address” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
    name: 'Term',
    schema: {
      fields: [
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions([
            'No access',
            'Repeated losses',
            'Carrier refuses',
          ]),
        },
        { name: 'until', label: 'Until', type: 'date' },
      ],
    },
  },
];
