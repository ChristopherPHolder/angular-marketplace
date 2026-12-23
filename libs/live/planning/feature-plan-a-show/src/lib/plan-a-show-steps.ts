import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a show” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'description', label: 'What it is about', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'minutes',
          label: 'Planned length',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'chat', label: 'Chat open', type: 'yes-no' },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
      ],
    },
  },
];
