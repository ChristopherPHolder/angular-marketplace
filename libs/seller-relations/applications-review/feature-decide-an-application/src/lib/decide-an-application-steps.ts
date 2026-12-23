import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide an application” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Application',
    schema: {
      fields: [
        {
          name: 'applicationNumber',
          label: 'Application number',
          type: 'text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Decline', 'Ask for more']),
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'tellThem',
          label: 'What you tell them',
          type: 'long-text',
          required: true,
        },
        {
          name: 'limitSalesStart',
          label: 'Limit sales at the start',
          type: 'yes-no',
        },
      ],
    },
  },
];
