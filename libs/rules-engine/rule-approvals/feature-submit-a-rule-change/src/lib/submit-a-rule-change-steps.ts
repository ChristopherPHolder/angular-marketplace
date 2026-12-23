import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Submit a rule change” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change',
    schema: {
      fields: [
        { name: 'ruleSet', label: 'Rule set', type: 'text', required: true },
        {
          name: 'changes',
          label: 'What changes',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Risk',
    schema: {
      fields: [
        {
          name: 'risky',
          label: 'How risky',
          type: 'choice',
          required: true,
          options: toOptions(['Low', 'Medium', 'High']),
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
        { name: 'reviewer', label: 'Reviewer', type: 'text' },
      ],
    },
  },
];
