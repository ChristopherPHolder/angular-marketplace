import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a screening rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Match',
    schema: {
      fields: [
        { name: 'ruleName', label: 'Rule name', type: 'text', required: true },
        {
          name: 'wordsPatterns',
          label: 'Words or patterns',
          type: 'long-text',
          required: true,
        },
        {
          name: 'categoriesApplies',
          label: 'Categories it applies to',
          type: 'text',
        },
      ],
    },
  },
  {
    name: 'Action',
    schema: {
      fields: [
        {
          name: 'whenMatches',
          label: 'When it matches',
          type: 'choice',
          required: true,
          options: toOptions(['Hold for review', 'Reject', 'Only flag']),
        },
        {
          name: 'alsoCheckListings',
          label: 'Also check listings already live',
          type: 'yes-no',
        },
      ],
    },
  },
];
