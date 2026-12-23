import { FormStep } from '@marketplace/core/forms/util';

/** What “Test a condition” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Test a condition',
    schema: {
      fields: [
        { name: 'condition', label: 'Condition', type: 'text', required: true },
        {
          name: 'pretendDay',
          label: 'Pretend the day is',
          type: 'date',
          required: true,
        },
        { name: 'sendSampleMe', label: 'Send a sample to me', type: 'yes-no' },
      ],
    },
  },
];
