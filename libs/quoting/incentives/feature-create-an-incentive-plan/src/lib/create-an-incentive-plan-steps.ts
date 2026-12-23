import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create an incentive plan” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create an incentive plan',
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
          name: 'ratePercent',
          label: 'Rate in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 30,
        },
        {
          name: 'startsPercentQuota',
          label: 'Starts at percent of quota',
          type: 'number',
          min: 0,
          max: 200,
        },
        {
          name: 'period',
          label: 'Period',
          type: 'choice',
          required: true,
          options: toOptions(['Month', 'Quarter', 'Year']),
        },
      ],
    },
  },
];
