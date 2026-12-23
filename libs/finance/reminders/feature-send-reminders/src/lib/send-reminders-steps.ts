import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Send reminders” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'lateLeastDays',
          label: 'Late for at least (days)',
          type: 'number',
          required: true,
          min: 1,
          max: 180,
        },
        {
          name: 'smallestAmount',
          label: 'Smallest amount',
          type: 'number',
          min: 0,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'How',
    schema: {
      fields: [
        {
          name: 'tone',
          label: 'Tone',
          type: 'choice',
          required: true,
          options: toOptions(['Friendly', 'Firm', 'Last notice']),
        },
        { name: 'addLateFees', label: 'Add late fees', type: 'yes-no' },
        {
          name: 'sentenceOwn',
          label: 'A sentence of your own',
          type: 'long-text',
        },
      ],
    },
  },
];
