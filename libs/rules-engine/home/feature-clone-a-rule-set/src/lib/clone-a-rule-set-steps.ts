import { FormStep } from '@marketplace/core/forms/util';

/** What “Clone a rule set” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Copy',
    schema: {
      fields: [
        { name: 'setCopy', label: 'Set to copy', type: 'text', required: true },
        {
          name: 'nameCopy',
          label: 'Name of the copy',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Scope',
    schema: {
      fields: [
        { name: 'market', label: 'Market', type: 'text' },
        { name: 'keepTestCases', label: 'Keep the test cases', type: 'yes-no' },
      ],
    },
  },
];
