import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Resolve a mismatch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Resolve a mismatch',
    schema: {
      fields: [
        {
          name: 'invoiceNumber',
          label: 'Invoice number',
          type: 'text',
          required: true,
        },
        {
          name: 'we',
          label: 'What do we do?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Accept the difference',
            'Ask for a credit note',
            'Hold payment',
          ]),
        },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
