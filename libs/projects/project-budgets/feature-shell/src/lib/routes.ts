import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProjectBudgetsStore } from '@marketplace/projects/project-budgets/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** What a project may spend, and what it has. */
export const routes = pagesOf(
  {
    domain: 'projects/project-budgets',
    access: 'permission',
    store: ProjectBudgetsStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'project-budgets',
      title: 'Project budgets',
      intro: 'Every budget with what is left.',
    },
    {
      page: 'detail',
      name: 'project-budget',
      title: 'Project budget',
    },
    {
      page: 'create',
      name: 'set-a-project-budget',
      title: 'Set a project budget',
      intro: 'Give a project an amount and a warning line.',
      submit: 'Set the budget',
      done: 'The budget is set.',
    },
    {
      page: 'overview',
      name: 'burn-rate',
      title: 'Burn rate',
      intro: 'How fast the money goes, against the time passed.',
      notes: [
        {
          heading: 'Early warning',
          text: 'Half spent at a third of the time needs a talk this week, not next month.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reforecast-a-project',
      title: 'Reforecast a project',
      intro: 'Say what you now expect to spend in all.',
      submit: 'Send the forecast',
      done: 'The new forecast is noted.',
      steps: [
        {
          name: 'Forecast',
          schema: {
            fields: [
              {
                name: 'budgetTitle',
                label: 'Budget title',
                type: 'text',
                required: true,
              },
              {
                name: 'expectedTotal',
                label: 'Expected total',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'changed',
                label: 'What changed?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
