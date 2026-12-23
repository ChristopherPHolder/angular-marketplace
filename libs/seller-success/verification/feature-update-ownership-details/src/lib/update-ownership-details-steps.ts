import { FormStep } from '@marketplace/core/forms/util';

/** What “Update ownership details” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Update ownership details',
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
          name: 'dateBirth',
          label: 'Date of birth',
          type: 'date',
          required: true,
        },
        {
          name: 'sharePercent',
          label: 'Share in percent',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        {
          name: 'countryResidence',
          label: 'Country of residence',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
