import { FormStep } from '@marketplace/core/forms/util';

/** What a bank wants to know before it says yes. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'About you',
    schema: {
      fields: [
        {
          name: 'birthday',
          label: 'Your birthday',
          type: 'date',
          required: true,
          min: '1920-01-01',
        },
        {
          name: 'address',
          label: 'Where you live',
          type: 'text',
          required: true,
          autocomplete: 'street-address',
        },
        {
          name: 'phone',
          label: 'Phone number',
          type: 'phone',
          required: true,
          help: 'Only for questions about this loan.',
          autocomplete: 'tel',
        },
      ],
    },
  },
  {
    name: 'Your money',
    schema: {
      fields: [
        {
          name: 'work',
          label: 'What you live from',
          type: 'choice',
          required: true,
          options: [
            { value: 'job', label: 'A job' },
            { value: 'own-business', label: 'My own business' },
            { value: 'pension', label: 'A pension' },
            { value: 'other', label: 'Something else' },
          ],
        },
        {
          name: 'income',
          label: 'What you get a month',
          type: 'number',
          required: true,
          min: 0,
          help: 'After tax, all of it together.',
        },
        {
          name: 'costs',
          label: 'What you need a month',
          type: 'number',
          required: true,
          min: 0,
          help: 'Rent, food, insurance and whatever else has to be paid.',
        },
        {
          name: 'loans',
          label: 'What you pay for other loans',
          type: 'number',
          min: 0,
        },
      ],
    },
  },
  {
    name: 'Before we send it',
    schema: {
      fields: [
        {
          name: 'note',
          label: 'Something the bank should know',
          type: 'long-text',
          max: 500,
        },
        {
          name: 'agreed',
          label: 'The bank may check what I wrote',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
