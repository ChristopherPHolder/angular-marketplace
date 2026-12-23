import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Register to bid” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'You',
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
          name: 'phone',
          label: 'Phone',
          type: 'phone',
          required: true,
          autocomplete: 'tel',
        },
        {
          name: 'bid',
          label: 'How you bid',
          type: 'choice',
          required: true,
          options: toOptions([
            'In the room',
            'Online',
            'By phone',
            'In writing',
          ]),
        },
      ],
    },
  },
  {
    name: 'Limit',
    schema: {
      fields: [
        {
          name: 'highestTotalWant',
          label: 'Highest total you want to spend',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        {
          name: 'iAcceptTerms',
          label: 'I accept the terms of the sale',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
