import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request access to an account” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Whose',
    schema: {
      fields: [
        {
          name: 'theirEMail',
          label: 'Their e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'numberCase',
          label: 'Number of the case',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'whyNeedLook',
          label: 'Why do you need to look?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'long',
          label: 'For how long',
          type: 'choice',
          required: true,
          options: toOptions(['15 minutes', 'An hour', 'A day']),
        },
      ],
    },
  },
];
