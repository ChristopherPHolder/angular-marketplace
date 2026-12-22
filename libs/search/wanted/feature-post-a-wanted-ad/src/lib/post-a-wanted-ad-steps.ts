import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Post a wanted ad” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'areLooking',
          label: 'What are you looking for?',
          type: 'text',
          required: true,
        },
        { name: 'describe', label: 'Describe it', type: 'long-text' },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          options: toOptions(['New', 'As new', 'Used', 'Doesn’t matter']),
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'wouldPay',
          label: 'What would you pay?',
          type: 'number',
          min: 1,
          max: 1000000,
        },
        { name: 'whereAre', label: 'Where are you?', type: 'text' },
        { name: 'untilWhen', label: 'Until when?', type: 'date' },
      ],
    },
  },
];
