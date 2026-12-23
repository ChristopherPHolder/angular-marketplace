import { FormStep } from '@marketplace/core/forms/util';

/** What “Correct my hours” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Day',
    schema: {
      fields: [
        { name: 'whichDay', label: 'Which day?', type: 'date', required: true },
        {
          name: 'reallyStarted',
          label: 'Really started at',
          type: 'time',
          required: true,
        },
        {
          name: 'reallyEnded',
          label: 'Really ended at',
          type: 'time',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'breakMinutes',
          label: 'Break in minutes',
          type: 'number',
          min: 0,
          max: 240,
        },
        {
          name: 'happened',
          label: 'What happened?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
