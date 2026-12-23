import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Validate a saving” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Validate a saving',
    schema: {
      fields: [
        {
          name: 'projectName',
          label: 'Project name',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions([
            'Confirmed',
            'Partly confirmed',
            'Not confirmed',
          ]),
        },
        {
          name: 'confirmedAmount',
          label: 'Confirmed amount',
          type: 'number',
          min: 0,
          max: 100000000,
        },
        { name: 'comment', label: 'Comment', type: 'long-text' },
      ],
    },
  },
];
