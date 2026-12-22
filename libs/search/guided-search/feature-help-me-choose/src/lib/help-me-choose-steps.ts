import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Help me choose” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What for',
    schema: {
      fields: [
        {
          name: 'who',
          label: 'Who is it for?',
          type: 'choice',
          required: true,
          options: toOptions(['Me', 'A present', 'My company']),
        },
        {
          name: 'oftenWillUse',
          label: 'How often will you use it?',
          type: 'choice',
          options: toOptions(['Every day', 'Every week', 'Now and then']),
        },
      ],
    },
  },
  {
    name: 'What matters',
    schema: {
      fields: [
        {
          name: 'mattersMost',
          label: 'What matters most?',
          type: 'choice',
          required: true,
          options: toOptions(['Price', 'Quality', 'Close by', 'Quick to get']),
        },
        {
          name: 'newUsed',
          label: 'New or used?',
          type: 'choice',
          options: toOptions(['New', 'Used', 'Both']),
        },
      ],
    },
  },
  {
    name: 'Money',
    schema: {
      fields: [
        {
          name: 'wantSpendMost',
          label: 'What do you want to spend at most?',
          type: 'number',
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
