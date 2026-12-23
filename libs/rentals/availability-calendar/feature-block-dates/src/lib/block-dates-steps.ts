import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Block dates” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Block dates',
    schema: {
      fields: [
        {
          name: 'whichAsset',
          label: 'Which asset?',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions(['Repair', 'Own use', 'Inspection', 'Other']),
        },
      ],
    },
  },
];
