import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Verify a bank change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Verify a bank change',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'whoDidCall',
          label: 'Who did you call?',
          type: 'text',
          required: true,
        },
        { name: 'called', label: 'Called on', type: 'date', required: true },
        {
          name: 'result',
          label: 'Result',
          type: 'choice',
          required: true,
          options: toOptions(['Confirmed', 'Not confirmed']),
        },
        { name: 'notes', label: 'Notes', type: 'long-text' },
      ],
    },
  },
];
