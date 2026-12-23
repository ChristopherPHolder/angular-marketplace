import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design a badge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Badge',
    schema: {
      fields: [
        {
          name: 'textBadge',
          label: 'Text on the badge',
          type: 'text',
          required: true,
        },
        {
          name: 'colour',
          label: 'Colour',
          type: 'choice',
          required: true,
          options: toOptions(['Green', 'Blue', 'Amber', 'Grey']),
        },
      ],
    },
  },
  {
    name: 'Meaning',
    schema: {
      fields: [
        {
          name: 'promises',
          label: 'What it promises',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
