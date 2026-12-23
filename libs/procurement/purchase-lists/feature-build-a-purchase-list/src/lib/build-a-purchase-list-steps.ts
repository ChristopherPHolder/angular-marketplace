import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build a purchase list” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'List',
    schema: {
      fields: [
        {
          name: 'nameList',
          label: 'Name of the list',
          type: 'text',
          required: true,
        },
        { name: 'whichTeam', label: 'For which team?', type: 'text' },
      ],
    },
  },
  {
    name: 'Entries',
    schema: {
      fields: [
        {
          name: 'articleNumbersOne',
          label: 'Article numbers, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'remindUsEvery',
          label: 'Remind us every',
          type: 'choice',
          options: toOptions(['Never', 'Week', 'Month']),
        },
      ],
    },
  },
];
