import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Model a scenario” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Scenario',
    schema: {
      fields: [
        {
          name: 'scenarioName',
          label: 'Scenario name',
          type: 'text',
          required: true,
        },
        {
          name: 'horizon',
          label: 'Horizon',
          type: 'choice',
          required: true,
          options: toOptions(['6 months', '1 year', '3 years']),
        },
      ],
    },
  },
  {
    name: 'Assumptions',
    schema: {
      fields: [
        {
          name: 'salesGrowthPercent',
          label: 'Sales growth in percent',
          type: 'number',
          required: true,
          min: -50,
          max: 200,
        },
        {
          name: 'averageCommissionPercent',
          label: 'Average commission in percent',
          type: 'number',
          min: 0,
          max: 50,
        },
        {
          name: 'sellerChurnPercent',
          label: 'Seller churn in percent',
          type: 'number',
          min: 0,
          max: 100,
        },
      ],
    },
  },
];
