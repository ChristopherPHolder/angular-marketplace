import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a business unit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a business unit',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'belongsUnder', label: 'Belongs under', type: 'text' },
        { name: 'costCentre', label: 'Cost centre', type: 'text' },
        {
          name: 'headUnit',
          label: 'Head of unit',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
