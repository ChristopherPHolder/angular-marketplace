import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a statement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Decision',
    schema: {
      fields: [
        {
          name: 'caseNumber',
          label: 'Case number',
          type: 'text',
          required: true,
        },
        {
          name: 'restriction',
          label: 'Restriction',
          type: 'choice',
          required: true,
          options: toOptions([
            'Removal',
            'Lower ranking',
            'Payout hold',
            'Suspension',
          ]),
        },
      ],
    },
  },
  {
    name: 'Grounds',
    schema: {
      fields: [
        {
          name: 'factsRelied',
          label: 'Facts relied on',
          type: 'long-text',
          required: true,
        },
        {
          name: 'ruleLawBroken',
          label: 'Rule or law broken',
          type: 'text',
          required: true,
        },
        {
          name: 'foundByAutomated',
          label: 'Found by automated means',
          type: 'yes-no',
        },
      ],
    },
  },
];
