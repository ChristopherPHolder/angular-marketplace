import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan an improvement” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan an improvement',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'problem',
          label: 'Problem',
          type: 'long-text',
          required: true,
        },
        { name: 'action', label: 'Action', type: 'long-text', required: true },
        { name: 'doneBy', label: 'Done by', type: 'date', required: true },
      ],
    },
  },
];
