import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decision table editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Question',
    schema: {
      fields: [
        {
          name: 'decide',
          label: 'What does it decide?',
          type: 'text',
          required: true,
        },
        {
          name: 'ifNoRow',
          label: 'If no row fits',
          type: 'choice',
          required: true,
          options: toOptions(['Ask a person', 'Say no', 'Say yes']),
        },
      ],
    },
  },
  {
    name: 'Rows',
    schema: {
      fields: [
        {
          name: 'rowsOneEach',
          label: 'Rows, one for each line: case then answer',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
