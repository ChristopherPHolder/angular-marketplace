import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan a follow-up” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        { name: 'due', label: 'Due on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'didPromise',
          label: 'What did you promise?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'important',
          label: 'How important?',
          type: 'choice',
          options: toOptions(['Low', 'Normal', 'High']),
        },
      ],
    },
  },
];
