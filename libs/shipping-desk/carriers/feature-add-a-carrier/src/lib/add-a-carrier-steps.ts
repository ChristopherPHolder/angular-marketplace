import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a carrier” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Carrier',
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
          name: 'contactEMail',
          label: 'Contact e-mail',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Service',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Parcels', 'Freight', 'Courier', 'Postal']),
        },
        {
          name: 'countriesServed',
          label: 'Countries served',
          type: 'long-text',
        },
      ],
    },
  },
];
