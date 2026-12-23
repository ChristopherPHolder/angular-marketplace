import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Log a call” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Call',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'didGo',
          label: 'How did it go?',
          type: 'choice',
          required: true,
          options: toOptions(['Reached', 'No answer', 'Call back later']),
        },
      ],
    },
  },
  {
    name: 'Notes',
    schema: {
      fields: [
        { name: 'wasSaid', label: 'What was said', type: 'long-text' },
        { name: 'planFollowUp', label: 'Plan a follow-up', type: 'yes-no' },
      ],
    },
  },
];
