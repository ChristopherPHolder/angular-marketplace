import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Log a call” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Log a call',
    schema: {
      fields: [
        { name: 'caller', label: 'Caller', type: 'text', required: true },
        { name: 'phoneNumber', label: 'Phone number', type: 'phone' },
        {
          name: 'direction',
          label: 'Direction',
          type: 'choice',
          required: true,
          options: toOptions(['Incoming', 'Outgoing']),
        },
        {
          name: 'wasSaid',
          label: 'What was said',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
