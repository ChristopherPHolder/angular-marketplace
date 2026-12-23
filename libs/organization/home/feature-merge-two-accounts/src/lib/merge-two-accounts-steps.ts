import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge two accounts” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge two accounts',
    schema: {
      fields: [
        {
          name: 'accountKeep',
          label: 'Account to keep',
          type: 'text',
          required: true,
        },
        {
          name: 'accountClose',
          label: 'Account to close',
          type: 'text',
          required: true,
        },
        { name: 'why', label: 'Why?', type: 'long-text', required: true },
        {
          name: 'iUnderstandCannot',
          label: 'I understand it cannot be undone',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
