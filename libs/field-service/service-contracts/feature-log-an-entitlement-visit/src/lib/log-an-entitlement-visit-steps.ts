import { FormStep } from '@marketplace/core/forms/util';

/** What “Log an entitlement visit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Log an entitlement visit',
    schema: {
      fields: [
        {
          name: 'contractNumber',
          label: 'Contract number',
          type: 'text',
          required: true,
        },
        {
          name: 'visitDate',
          label: 'Visit date',
          type: 'date',
          required: true,
        },
        { name: 'workDone', label: 'Work done', type: 'long-text' },
      ],
    },
  },
];
