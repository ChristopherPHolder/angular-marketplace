import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Review a category plan” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Review a category plan',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'stillValid',
          label: 'Still valid?',
          type: 'choice',
          required: true,
          options: toOptions(['Yes', 'With changes', 'No']),
        },
        {
          name: 'nextReview',
          label: 'Next review',
          type: 'date',
          required: true,
        },
        { name: 'changes', label: 'Changes', type: 'long-text' },
      ],
    },
  },
];
