import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** Money set aside for discounts and promotions. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/promotion-budgets',
    access: 'permission',
    store: PromotionBudgetsStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'promotion-budgets',
      title: 'Promotion budgets',
      intro: 'Budgets by team, with what is left.',
    },
    {
      page: 'detail',
      name: 'promotion-budget',
      title: 'Promotion budget',
    },
    {
      page: 'create',
      name: 'open-a-promotion-budget',
      title: 'Open a promotion budget',
      intro: 'Set money aside before the offers go out.',
      submit: 'Open it',
      done: 'The budget is open for campaigns.',
    },
    {
      page: 'overview',
      name: 'budget-burn',
      title: 'Budget burn',
      intro: 'How fast each budget is being spent.',
      views: PROMOTION_VIEWS,
      all: 'promotions',
      notes: [
        {
          heading: 'Pace',
          text: 'Spending most of a budget early leaves the season thin.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-promotion-money',
      title: 'Move promotion money',
      intro: 'Shift money from a quiet campaign to a busy one.',
      submit: 'Move it',
      done: 'Moved. Both budgets show the new amounts.',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'fromBudget',
                label: 'From budget',
                type: 'text',
                required: true,
              },
              {
                name: 'budget',
                label: 'To budget',
                type: 'text',
                required: true,
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              { name: 'why', label: 'Why?', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
