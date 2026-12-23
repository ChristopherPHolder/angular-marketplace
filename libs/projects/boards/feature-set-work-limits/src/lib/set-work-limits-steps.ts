import { FormStep } from '@marketplace/core/forms/util';

/** What “Set work limits” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set work limits',
    schema: {
      fields: [
        {
          name: 'tasksProgressPer',
          label: 'Tasks in progress per person',
          type: 'number',
          min: 1,
          max: 20,
        },
        {
          name: 'tasksReview',
          label: 'Tasks in review',
          type: 'number',
          min: 1,
          max: 50,
        },
        {
          name: 'warnWhenExceeded',
          label: 'Warn when exceeded',
          type: 'yes-no',
        },
      ],
    },
  },
];
