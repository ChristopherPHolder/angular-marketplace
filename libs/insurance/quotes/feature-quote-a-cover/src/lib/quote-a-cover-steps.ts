import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Quote a cover” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Object',
    schema: {
      fields: [
        {
          name: 'beCovered',
          label: 'What is to be covered',
          type: 'choice',
          required: true,
          options: toOptions([
            'Vehicle',
            'Home goods',
            'Electronics',
            'Valuables',
          ]),
        },
        {
          name: 'itsValue',
          label: 'Its value',
          type: 'number',
          required: true,
          min: 50,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Holder',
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
          name: 'eMail',
          label: 'E-mail',
          type: 'text',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'claimsLastFive',
          label: 'Claims in the last five years',
          type: 'number',
          min: 0,
          max: 20,
        },
      ],
    },
  },
];
