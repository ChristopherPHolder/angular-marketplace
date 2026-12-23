import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Simulate a schedule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compare',
    schema: {
      fields: [
        {
          name: 'scheduleName',
          label: 'Schedule name',
          type: 'text',
          required: true,
        },
        {
          name: 'against',
          label: 'Against',
          type: 'choice',
          required: true,
          options: toOptions(['The current rates', 'Another draft']),
        },
      ],
    },
  },
  {
    name: 'Assume',
    schema: {
      fields: [
        {
          name: 'changeSalesVolume',
          label: 'Change in sales volume in percent',
          type: 'number',
          min: -50,
          max: 100,
        },
        {
          name: 'leaveOutNegotiated',
          label: 'Leave out negotiated sellers',
          type: 'yes-no',
        },
      ],
    },
  },
];
