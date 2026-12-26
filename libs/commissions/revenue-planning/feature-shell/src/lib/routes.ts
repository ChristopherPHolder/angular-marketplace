import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** What we expect to earn, and what would change it. */
export const routes = pagesOf(
  {
    domain: 'commissions/revenue-planning',
    access: 'permission',
    store: RevenuePlanningStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'revenue-scenarios',
      title: 'Revenue scenarios',
      intro: 'Targets and the assumptions behind them.',
    },
    {
      page: 'detail',
      name: 'revenue-scenario',
      title: 'Revenue scenario',
    },
    {
      page: 'ask',
      name: 'model-a-scenario',
      title: 'Model a scenario',
      intro: 'Turn a few knobs and see the year.',
      submit: 'Calculate',
      done: 'The scenario is calculated and saved.',
      steps: [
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
      ],
    },
    {
      page: 'overview',
      name: 'revenue-forecast',
      title: 'Revenue forecast',
      intro: 'Where the year ends if nothing changes.',
    },
    {
      page: 'create',
      name: 'set-revenue-targets',
      title: 'Set revenue targets',
      intro: 'A number, a date and somebody who owns it.',
      submit: 'Set the target',
      done: 'The target is set and tracked from today.',
    },
  ],
);
