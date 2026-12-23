import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan a closure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a closure',
    schema: {
      fields: [
        { name: 'firstDay', label: 'First day', type: 'date', required: true },
        { name: 'lastDay', label: 'Last day', type: 'date', required: true },
        {
          name: 'ordersDuringClosure',
          label: 'Orders during closure',
          type: 'choice',
          options: toOptions(['Block them', 'Accept and ship later']),
        },
      ],
    },
  },
];
