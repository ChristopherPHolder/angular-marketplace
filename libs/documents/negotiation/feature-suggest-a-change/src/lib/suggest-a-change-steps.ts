import { FormStep } from '@marketplace/core/forms/util';

/** What “Suggest a change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Suggest a change',
    schema: {
      fields: [
        {
          name: 'whichPart',
          label: 'Which part?',
          type: 'text',
          required: true,
        },
        {
          name: 'wording',
          label: 'Your wording',
          type: 'long-text',
          required: true,
        },
        { name: 'why', label: 'Why?', type: 'long-text', required: true },
        {
          name: 'condition',
          label: 'It is a condition for you',
          type: 'yes-no',
        },
      ],
    },
  },
];
