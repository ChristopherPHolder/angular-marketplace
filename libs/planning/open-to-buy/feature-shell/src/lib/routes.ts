import { pagesOf } from '@marketplace/core/kinds/feature';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** How much money is still free for buying. */
export const routes = pagesOf(
  {
    domain: 'planning/open-to-buy',
    access: 'permission',
    store: OpenToBuyStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'buying-budgets',
      title: 'Buying budgets',
      intro: 'Budgets by category and season.',
    },
    {
      page: 'detail',
      name: 'buying-budget',
      title: 'Buying budget',
    },
    {
      page: 'create',
      name: 'allocate-buying-budget',
      title: 'Allocate buying budget',
      intro: 'Give a category its share for the season.',
      submit: 'Allocate',
      done: 'The money is set aside.',
    },
    {
      page: 'overview',
      name: 'open-to-buy',
      title: 'Open to buy',
      intro: 'What can still be ordered this month.',
      notes: [
        {
          heading: 'Hold some back',
          text: 'Keep a tenth for the surprise that always sells.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-budget-between-categories',
      title: 'Move budget between categories',
      intro: 'Shift money to where demand has gone.',
      submit: 'Move it',
      done: 'The budget is moved.',
      steps: [
        {
          name: 'Transfer',
          schema: {
            fields: [
              {
                name: 'fromCategory',
                label: 'From category',
                type: 'text',
                required: true,
              },
              {
                name: 'category',
                label: 'To category',
                type: 'text',
                required: true,
              },
              {
                name: 'sumMove',
                label: 'Sum to move',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              { name: 'reason', label: 'Reason', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
