import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask for something new” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'need',
          label: 'What do you need?',
          type: 'text',
          required: true,
        },
        {
          name: 'whyUsualChoice',
          label: 'Why the usual choice does not work',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'When and how much',
    schema: {
      fields: [
        { name: 'neededBy', label: 'Needed by', type: 'date' },
        {
          name: 'budget',
          label: 'Budget',
          type: 'number',
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
