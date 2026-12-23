import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Stop a test early” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Stop a test early',
    schema: {
      fields: [
        { name: 'testName', label: 'Test name', type: 'text', required: true },
        {
          name: 'keep',
          label: 'Keep',
          type: 'choice',
          required: true,
          options: toOptions(['The original', 'The variant']),
        },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
