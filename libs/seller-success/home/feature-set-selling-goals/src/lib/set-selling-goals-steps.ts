import { FormStep } from '@marketplace/core/forms/util';

/** What “Set selling goals” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set selling goals',
    schema: {
      fields: [
        {
          name: 'salesGoal',
          label: 'Sales goal',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'newListingsGoal',
          label: 'New listings goal',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'answerMessagesWithin',
          label: 'Answer messages within hours',
          type: 'number',
          min: 1,
          max: 72,
        },
      ],
    },
  },
];
