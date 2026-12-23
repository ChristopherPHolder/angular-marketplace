import { FormStep } from '@marketplace/core/forms/util';

/** What “Provision an account” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Provision an account',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          autocomplete: 'address-level2',
        },
      ],
    },
  },
];
