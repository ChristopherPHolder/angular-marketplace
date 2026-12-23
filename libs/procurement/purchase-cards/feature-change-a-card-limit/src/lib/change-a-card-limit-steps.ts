import { FormStep } from '@marketplace/core/forms/util';

/** What “Change a card limit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change a card limit',
    schema: {
      fields: [
        {
          name: 'cardEnding',
          label: 'Card ending in',
          type: 'text',
          required: true,
        },
        {
          name: 'newMonthlyLimit',
          label: 'New monthly limit',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        { name: 'untilWhen', label: 'Until when?', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
