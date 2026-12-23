import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Ask sellers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Survey',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'questions',
          label: 'Questions',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Audience',
    schema: {
      fields: [
        {
          name: 'ask',
          label: 'Ask',
          type: 'choice',
          required: true,
          options: toOptions(['All sellers', 'New sellers', 'Top sellers']),
        },
        { name: 'close', label: 'Close on', type: 'date' },
      ],
    },
  },
];
