import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Review a flagged return” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Case',
    schema: {
      fields: [
        {
          name: 'returnNumber',
          label: 'Return number',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Genuine', 'Watch', 'Abuse']),
        },
      ],
    },
  },
  {
    name: 'Evidence',
    schema: {
      fields: [
        {
          name: 'checked',
          label: 'What you checked',
          type: 'long-text',
          required: true,
        },
        { name: 'tellBuyer', label: 'Tell the buyer', type: 'yes-no' },
      ],
    },
  },
];
