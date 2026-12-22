import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create an alert” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create an alert',
    schema: {
      fields: [
        {
          name: 'whichNumber',
          label: 'Which number',
          type: 'choice',
          required: true,
          options: toOptions([
            'Views',
            'Sales',
            'Revenue',
            'Rating',
            'Answers in time',
          ]),
        },
        {
          name: 'when',
          label: 'When it',
          type: 'choice',
          required: true,
          options: toOptions(['Falls', 'Rises', 'Does either']),
        },
        {
          name: 'byManyPercent',
          label: 'By how many percent',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        { name: 'byEMail', label: 'By e-mail', type: 'yes-no' },
        { name: 'phone', label: 'On my phone', type: 'yes-no' },
      ],
    },
  },
];
