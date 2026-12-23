import { FormStep } from '@marketplace/core/forms/util';

/** What “Grant an exception” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Exception',
    schema: {
      fields: [
        {
          name: 'accountEMail',
          label: 'Account e-mail',
          type: 'email',
          required: true,
        },
        { name: 'ruleName', label: 'Rule name', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Safeguard',
    schema: {
      fields: [
        {
          name: 'extraControlPlace',
          label: 'Extra control in place',
          type: 'long-text',
          required: true,
        },
        { name: 'ends', label: 'Ends on', type: 'date', required: true },
      ],
    },
  },
];
