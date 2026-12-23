import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Consult on a change” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change',
    schema: {
      fields: [
        {
          name: 'ruleConcerned',
          label: 'Rule concerned',
          type: 'text',
          required: true,
        },
        {
          name: 'wouldChange',
          label: 'What would change',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Who and until when',
    schema: {
      fields: [
        {
          name: 'ask',
          label: 'Ask',
          type: 'choice',
          required: true,
          options: toOptions(['Sellers', 'Buyers', 'Both']),
        },
        { name: 'close', label: 'Close on', type: 'date', required: true },
      ],
    },
  },
];
