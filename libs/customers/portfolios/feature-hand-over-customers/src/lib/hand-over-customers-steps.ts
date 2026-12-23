import { FormStep } from '@marketplace/core/forms/util';

/** What “Hand over customers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'text', required: true },
        { name: 'to', label: 'To', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'whichCustomers',
          label: 'Which customers?',
          type: 'long-text',
          required: true,
        },
        { name: 'fromWhen', label: 'From when', type: 'date' },
        { name: 'know', label: 'What to know', type: 'long-text' },
      ],
    },
  },
];
