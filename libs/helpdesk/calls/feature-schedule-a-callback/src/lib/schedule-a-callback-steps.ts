import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a callback” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Schedule a callback',
    schema: {
      fields: [
        { name: 'whoCall', label: 'Who to call', type: 'text', required: true },
        {
          name: 'numberDial',
          label: 'Number to dial',
          type: 'phone',
          required: true,
        },
        {
          name: 'dayCall',
          label: 'Day of the call',
          type: 'date',
          required: true,
        },
        { name: 'time', label: 'Time', type: 'time' },
      ],
    },
  },
];
