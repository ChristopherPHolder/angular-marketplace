import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Escalate a case” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Escalate a case',
    schema: {
      fields: [
        {
          name: 'caseNumber',
          label: 'Case number',
          type: 'text',
          required: true,
        },
        {
          name: 'whyNow',
          label: 'Why now?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'businessImpact',
          label: 'Business impact',
          type: 'choice',
          options: toOptions(['Sales blocked', 'Money held', 'Minor']),
        },
      ],
    },
  },
];
