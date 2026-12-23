import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a mitigation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a mitigation',
    schema: {
      fields: [
        {
          name: 'riskNumber',
          label: 'Risk number',
          type: 'text',
          required: true,
        },
        { name: 'action', label: 'Action', type: 'long-text', required: true },
        { name: 'who', label: 'Who does it', type: 'text', required: true },
        { name: 'byWhen', label: 'By when', type: 'date' },
      ],
    },
  },
];
