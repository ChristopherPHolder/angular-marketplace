import { FormStep } from '@marketplace/core/forms/util';

/** What “Write an action plan” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write an action plan',
    schema: {
      fields: [
        {
          name: 'issueReference',
          label: 'Issue reference',
          type: 'text',
          required: true,
        },
        { name: 'cause', label: 'Cause', type: 'long-text', required: true },
        {
          name: 'willChange',
          label: 'What you will change',
          type: 'long-text',
          required: true,
        },
        { name: 'byWhen', label: 'By when', type: 'date', required: true },
      ],
    },
  },
];
