import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record an authentication” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record an authentication',
    schema: {
      fields: [
        {
          name: 'itemReference',
          label: 'Item reference',
          type: 'text',
          required: true,
        },
        {
          name: 'result',
          label: 'Result',
          type: 'choice',
          required: true,
          options: toOptions(['Genuine', 'Not genuine', 'Cannot tell']),
        },
        {
          name: 'checked',
          label: 'What you checked',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
