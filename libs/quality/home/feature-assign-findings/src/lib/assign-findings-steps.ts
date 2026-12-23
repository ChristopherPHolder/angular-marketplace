import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign findings” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign findings',
    schema: {
      fields: [
        {
          name: 'findingNumbers',
          label: 'Finding numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'owner', label: 'Owner', type: 'text', required: true },
        { name: 'answerExpectedBy', label: 'Answer expected by', type: 'date' },
      ],
    },
  },
];
