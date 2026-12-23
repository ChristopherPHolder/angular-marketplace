import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create an earning rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Earn',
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
          name: 'forWhat',
          label: 'For what',
          type: 'choice',
          required: true,
          options: toOptions(['Buying', 'Reviewing', 'Referring', 'Visiting']),
        },
      ],
    },
  },
  {
    name: 'Rate',
    schema: {
      fields: [
        {
          name: 'pointsPerEuro',
          label: 'Points per euro',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'fixedPoints',
          label: 'Fixed points',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'capPerMonth',
          label: 'Cap per month',
          type: 'number',
          min: 0,
          max: 100000,
        },
      ],
    },
  },
];
