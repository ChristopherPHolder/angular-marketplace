import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Block a consumer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Consumer',
    schema: {
      fields: [
        { name: 'keyName', label: 'Key name', type: 'text', required: true },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Abuse',
            'Unpaid',
            'Leaked key',
            'Broken client',
          ]),
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'theyAreTold',
          label: 'What they are told',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
