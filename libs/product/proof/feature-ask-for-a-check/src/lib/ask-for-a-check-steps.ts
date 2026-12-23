import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Ask for a check” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'The check',
    schema: {
      fields: [
        {
          name: 'shouldBeChecked',
          label: 'What should be checked?',
          type: 'choice',
          required: true,
          options: toOptions(['Genuine', 'Condition', 'Both']),
        },
        {
          name: 'makesUnsure',
          label: 'What makes you unsure?',
          type: 'long-text',
        },
        { name: 'byWhenNeed', label: 'By when do you need it?', type: 'date' },
      ],
    },
  },
  {
    name: 'Where to reach you',
    schema: {
      fields: [
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
      ],
    },
  },
];
