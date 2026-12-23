import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Dismiss suggestions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dismiss suggestions',
    schema: {
      fields: [
        {
          name: 'kindSuggestion',
          label: 'Kind of suggestion',
          type: 'choice',
          required: true,
          options: toOptions(['Price', 'Pictures', 'Delivery', 'Advertising']),
        },
        { name: 'why', label: 'Why?', type: 'long-text' },
      ],
    },
  },
];
