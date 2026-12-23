import { FormStep } from '@marketplace/core/forms/util';

/** What “Renew seller terms” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Agreement',
    schema: {
      fields: [
        {
          name: 'contractNumber',
          label: 'Contract number',
          type: 'text',
          required: true,
        },
        {
          name: 'newEndDate',
          label: 'New end date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Changes',
    schema: {
      fields: [
        { name: 'keepRateAs', label: 'Keep the rate as it is', type: 'yes-no' },
        { name: 'elseChanges', label: 'What else changes', type: 'long-text' },
      ],
    },
  },
];
