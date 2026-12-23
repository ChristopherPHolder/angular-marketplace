import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Tax details” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Tax details',
    schema: {
      fields: [
        {
          name: 'taxNumber',
          label: 'Tax number',
          type: 'text',
          required: true,
        },
        {
          name: 'country',
          label: 'Country',
          type: 'choice',
          required: true,
          options: toOptions([
            'Austria',
            'France',
            'Germany',
            'Italy',
            'Netherlands',
          ]),
        },
        { name: 'iAmSmall', label: 'I am a small business', type: 'yes-no' },
        { name: 'taxOffice', label: 'Tax office', type: 'text' },
        {
          name: 'reportsGo',
          label: 'Reports go to',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
