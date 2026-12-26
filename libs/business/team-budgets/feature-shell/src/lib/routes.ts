import { pagesOf } from '@marketplace/core/kinds/feature';
import { TeamBudgetsStore } from '@marketplace/business/team-budgets/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** What each team may spend. */
export const routes = pagesOf(
  {
    domain: 'business/team-budgets',
    access: 'signed-in',
    store: TeamBudgetsStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'team-budgets',
      title: 'Team budgets',
      intro: 'The budget of each team, and how much is left.',
    },
    {
      page: 'detail',
      name: 'team-budget',
      title: 'Team budget',
    },
    {
      page: 'create',
      name: 'set-a-team-budget',
      title: 'Set a team budget',
      intro: 'One team, one amount, one period.',
      submit: 'Set the budget',
      done: 'The team sees it from now on.',
    },
  ],
);
