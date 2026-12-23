import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask for help with a task” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ask for help with a task',
    schema: {
      fields: [
        { name: 'taskName', label: 'Task name', type: 'text', required: true },
        {
          name: 'whereAreStuck',
          label: 'Where are you stuck?',
          type: 'long-text',
          required: true,
        },
        { name: 'bestTimeCall', label: 'Best time to call', type: 'time' },
      ],
    },
  },
];
