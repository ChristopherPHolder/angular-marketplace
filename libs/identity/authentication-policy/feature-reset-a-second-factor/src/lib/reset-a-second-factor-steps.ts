import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reset a second factor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Account',
    schema: {
      fields: [
        {
          name: 'accountEMail',
          label: 'Account e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'confirmedWhoThey',
          label: 'How you confirmed who they are',
          type: 'choice',
          required: true,
          options: toOptions(['Video call', 'In person', 'Manager confirmed']),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        {
          name: 'happened',
          label: 'What happened',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
