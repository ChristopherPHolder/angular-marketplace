import { FormStep } from '@marketplace/core/forms/util';

/** What “Preview a ranking” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Preview a ranking',
    schema: {
      fields: [
        {
          name: 'shopperTypes',
          label: 'What a shopper types',
          type: 'text',
          required: true,
        },
        { name: 'market', label: 'Market', type: 'text' },
        {
          name: 'includeDraftRules',
          label: 'Include draft rules',
          type: 'yes-no',
        },
      ],
    },
  },
];
