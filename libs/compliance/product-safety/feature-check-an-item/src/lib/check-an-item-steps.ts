import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Check an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Item',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        { name: 'checked', label: 'Checked on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Result',
    schema: {
      fields: [
        {
          name: 'certificateThere',
          label: 'Certificate is there',
          type: 'yes-no',
        },
        {
          name: 'outcome',
          label: 'Outcome',
          type: 'choice',
          required: true,
          options: toOptions(['Safe', 'Safe with a warning', 'Not safe']),
        },
        { name: 'saw', label: 'What you saw', type: 'long-text' },
      ],
    },
  },
];
