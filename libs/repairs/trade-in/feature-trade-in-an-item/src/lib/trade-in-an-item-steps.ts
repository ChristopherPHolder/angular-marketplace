import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Trade in an item” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Item',
    schema: {
      fields: [
        {
          name: 'whatIsIt',
          label: 'What is it?',
          type: 'text',
          required: true,
        },
        { name: 'brand', label: 'Brand', type: 'text' },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: toOptions(['Like new', 'Good', 'Used', 'Broken']),
        },
      ],
    },
  },
  {
    name: 'You',
    schema: {
      fields: [
        {
          name: 'getUs',
          label: 'How to get it to us',
          type: 'choice',
          required: true,
          options: toOptions(['I bring it', 'Send me a label', 'Pick it up']),
        },
      ],
    },
  },
];
