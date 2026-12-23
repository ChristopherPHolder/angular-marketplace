import { FormStep } from '@marketplace/core/forms/util';

/** What “Set trace retention” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set trace retention',
    schema: {
      fields: [
        {
          name: 'keepFullTraces',
          label: 'Keep full traces for days',
          type: 'number',
          required: true,
          min: 7,
          max: 3650,
        },
        {
          name: 'keepSummariesMonths',
          label: 'Keep summaries for months',
          type: 'number',
          required: true,
          min: 1,
          max: 120,
        },
        {
          name: 'blankPersonalFacts',
          label: 'Blank personal facts after the first period',
          type: 'yes-no',
        },
      ],
    },
  },
];
