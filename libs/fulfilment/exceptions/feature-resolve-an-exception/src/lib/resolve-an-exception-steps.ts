import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Resolve an exception” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fix',
    schema: {
      fields: [
        {
          name: 'caseNumber',
          label: 'Case number',
          type: 'text',
          required: true,
        },
        {
          name: 'did',
          label: 'What you did',
          type: 'choice',
          required: true,
          options: toOptions([
            'Reshipped',
            'Refunded',
            'Address corrected',
            'Cancelled the order',
          ]),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [{ name: 'caused', label: 'What caused it', type: 'long-text' }],
    },
  },
];
