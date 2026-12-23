import { FormStep } from '@marketplace/core/forms/util';

/** What “Correct commissions in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Range',
    schema: {
      fields: [
        { name: 'soldFrom', label: 'Sold from', type: 'date', required: true },
        {
          name: 'soldUntil',
          label: 'Sold until',
          type: 'date',
          required: true,
        },
        {
          name: 'categoryConcerned',
          label: 'Category concerned',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Correction',
    schema: {
      fields: [
        {
          name: 'rightRatePercent',
          label: 'Right rate in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 50,
        },
        {
          name: 'explainMistake',
          label: 'Explain the mistake',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
