import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change a subscription in bulk” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change a subscription in bulk',
    schema: {
      fields: [
        {
          name: 'whichPlan',
          label: 'Which plan?',
          type: 'text',
          required: true,
        },
        {
          name: 'changes',
          label: 'What changes?',
          type: 'choice',
          required: true,
          options: toOptions(['Plan', 'Price', 'Billing day']),
        },
        { name: 'newValue', label: 'New value', type: 'text', required: true },
        {
          name: 'effectiveFrom',
          label: 'Effective from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
