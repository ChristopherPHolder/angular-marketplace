import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a drop-off location” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Where',
    schema: {
      fields: [
        {
          name: 'businessName',
          label: 'Business name',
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
    name: 'Service',
    schema: {
      fields: [
        {
          name: 'acceptsParcelsWithout',
          label: 'Accepts parcels without a box',
          type: 'yes-no',
        },
        { name: 'printsLabels', label: 'Prints labels', type: 'yes-no' },
      ],
    },
  },
];
