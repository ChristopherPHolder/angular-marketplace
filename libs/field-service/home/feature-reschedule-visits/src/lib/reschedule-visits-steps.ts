import { FormStep } from '@marketplace/core/forms/util';

/** What “Reschedule visits” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reschedule visits',
    schema: {
      fields: [
        {
          name: 'visitNumbers',
          label: 'Visit numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'newDay', label: 'New day', type: 'date', required: true },
        { name: 'tellCustomers', label: 'Tell the customers', type: 'yes-no' },
      ],
    },
  },
];
