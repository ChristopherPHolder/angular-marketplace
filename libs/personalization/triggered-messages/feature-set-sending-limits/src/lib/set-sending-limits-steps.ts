import { FormStep } from '@marketplace/core/forms/util';

/** What “Set sending limits” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set sending limits',
    schema: {
      fields: [
        {
          name: 'mostMessagesWeek',
          label: 'Most messages a week',
          type: 'number',
          min: 0,
          max: 20,
        },
        {
          name: 'mostPushMessages',
          label: 'Most push messages a day',
          type: 'number',
          min: 0,
          max: 5,
        },
        { name: 'quietFrom', label: 'Quiet from', type: 'time' },
        { name: 'quietUntil', label: 'Quiet until', type: 'time' },
      ],
    },
  },
];
