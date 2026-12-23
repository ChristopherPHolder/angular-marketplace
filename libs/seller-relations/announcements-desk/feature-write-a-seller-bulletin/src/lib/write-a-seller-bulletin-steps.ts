import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a seller bulletin” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Bulletin',
    schema: {
      fields: [
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        {
          name: 'message',
          label: 'Message',
          type: 'long-text',
          required: true,
        },
        {
          name: 'sendAs',
          label: 'Send as',
          type: 'choice',
          options: toOptions(['E-mail', 'In the inbox']),
        },
      ],
    },
  },
  {
    name: 'Action',
    schema: {
      fields: [
        { name: 'shouldThey', label: 'What should they do?', type: 'text' },
        { name: 'byWhen', label: 'By when', type: 'date' },
      ],
    },
  },
];
