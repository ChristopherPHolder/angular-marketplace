import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Find what suits me” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Your place',
    schema: {
      fields: [
        {
          name: 'whereWillBe',
          label: 'Where will it be used?',
          type: 'choice',
          required: true,
          options: toOptions(['At home', 'Outdoors', 'At work', 'On the way']),
        },
        {
          name: 'muchRoomHave',
          label: 'How much room do you have?',
          type: 'choice',
          options: toOptions(['Very little', 'Enough', 'Plenty']),
        },
      ],
    },
  },
  {
    name: 'Your habits',
    schema: {
      fields: [
        {
          name: 'oftenWillUse',
          label: 'How often will you use it?',
          type: 'choice',
          required: true,
          options: toOptions(['Every day', 'Every week', 'Now and then']),
        },
        {
          name: 'mattersMost',
          label: 'What matters most?',
          type: 'choice',
          required: true,
          options: toOptions(['Price', 'Durability', 'Looks', 'Easy to use']),
        },
      ],
    },
  },
  {
    name: 'Your budget',
    schema: {
      fields: [
        {
          name: 'wouldSpendMost',
          label: 'What would you spend at most?',
          type: 'number',
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
