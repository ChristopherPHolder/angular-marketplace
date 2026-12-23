import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design the application” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Questions',
    schema: {
      fields: [
        {
          name: 'whichForm',
          label: 'Which form',
          type: 'text',
          required: true,
        },
        {
          name: 'questionsAsk',
          label: 'Questions to ask',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Proof',
    schema: {
      fields: [
        {
          name: 'documentsRequired',
          label: 'Documents required',
          type: 'choices',
          required: true,
          options: toOptions([
            'Identity document',
            'Trade register',
            'Tax number',
            'Sample photos',
          ]),
        },
      ],
    },
  },
];
