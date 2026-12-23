import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change a schedule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change a schedule',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'every',
          label: 'Every',
          type: 'choice',
          required: true,
          options: toOptions(['Week', 'Two weeks', 'Month', 'Quarter']),
        },
        {
          name: 'deliveryDay',
          label: 'Delivery day',
          type: 'choice',
          options: toOptions(['Monday', 'Wednesday', 'Friday']),
        },
      ],
    },
  },
];
