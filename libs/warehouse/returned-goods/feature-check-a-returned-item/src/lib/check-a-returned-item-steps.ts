import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Check a returned item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'returnNumber',
          label: 'Return number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'State',
    schema: {
      fields: [
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: toOptions(['As new', 'Used', 'Damaged', 'Incomplete']),
        },
        {
          name: 'whereGo',
          label: 'Where does it go?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Back to stock',
            'Repair',
            'Back to supplier',
            'Recycle',
          ]),
        },
        { name: 'saw', label: 'What you saw', type: 'long-text' },
      ],
    },
  },
];
