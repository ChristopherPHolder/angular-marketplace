import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Message an account team” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Message an account team',
    schema: {
      fields: [
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        {
          name: 'urgency',
          label: 'Urgency',
          type: 'choice',
          options: toOptions(['Normal', 'Soon', 'Today']),
        },
        {
          name: 'message',
          label: 'Your message',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
