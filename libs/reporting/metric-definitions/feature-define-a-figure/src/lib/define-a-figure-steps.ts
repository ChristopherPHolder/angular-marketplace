import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Define a figure” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Figure',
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
          name: 'unit',
          label: 'Unit',
          type: 'choice',
          required: true,
          options: toOptions(['Count', 'Money', 'Percent', 'Seconds']),
        },
      ],
    },
  },
  {
    name: 'Meaning',
    schema: {
      fields: [
        {
          name: 'calculated',
          label: 'How it is calculated',
          type: 'long-text',
          required: true,
        },
        { name: 'excluded', label: 'What is excluded', type: 'long-text' },
        {
          name: 'ownerEMail',
          label: 'Owner e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
