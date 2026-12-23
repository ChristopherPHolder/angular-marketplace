import { FormStep } from '@marketplace/core/forms/util';

/** What “Reassign accounts” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reassign accounts',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'text', required: true },
        { name: 'to', label: 'To', type: 'text', required: true },
        {
          name: 'accountsOnePer',
          label: 'Accounts, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'fromWhichDay',
          label: 'From which day?',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
