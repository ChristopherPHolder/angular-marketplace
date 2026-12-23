import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build a save offer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build a save offer',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions([
            'Discount',
            'Pause',
            'Smaller plan',
            'Free month',
          ]),
        },
        {
          name: 'reason',
          label: 'For reason',
          type: 'choice',
          options: toOptions(['Price', 'Unused', 'Problems']),
        },
        { name: 'runsUntil', label: 'Runs until', type: 'date' },
      ],
    },
  },
];
