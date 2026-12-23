import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approval chain editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'needsYes',
          label: 'What needs a yes?',
          type: 'choice',
          required: true,
          options: toOptions([
            'A purchase',
            'A refund',
            'A new listing',
            'A price change',
          ]),
        },
        {
          name: 'fromWhichAmount',
          label: 'From which amount',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'firstDecide',
          label: 'First to decide',
          type: 'text',
          required: true,
        },
        { name: 'secondDecide', label: 'Second to decide', type: 'text' },
        {
          name: 'afterManyDays',
          label: 'After how many days it moves on',
          type: 'number',
          required: true,
          min: 1,
          max: 30,
        },
      ],
    },
  },
];
