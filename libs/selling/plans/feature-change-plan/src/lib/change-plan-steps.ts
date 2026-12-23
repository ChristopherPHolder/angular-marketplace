import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change plan” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change plan',
    schema: {
      fields: [
        {
          name: 'plan',
          label: 'Plan',
          type: 'choice',
          required: true,
          options: toOptions(['Starter', 'Regular', 'Large']),
        },
        {
          name: 'pay',
          label: 'Pay',
          type: 'choice',
          options: toOptions(['Every month', 'Once a year']),
        },
        {
          name: 'iAgreeNew',
          label: 'I agree to the new fees',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
