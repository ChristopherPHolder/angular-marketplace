import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What each team may spend.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/team-budgets'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Team budgets',
        resolve: { page: pageLayout('business/team-budgets/team-budgets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/team-budgets/feature-team-budgets'
            )
          ).TeamBudgetsPage,
      },
      {
        path: 'team-budget/:id',
        title: 'Team budget',
        resolve: { page: pageLayout('business/team-budgets/team-budget') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/team-budgets/feature-team-budget'
            )
          ).TeamBudgetPage,
      },
      {
        path: 'set-a-team-budget',
        title: 'Set a team budget',
        resolve: {
          page: pageLayout('business/team-budgets/set-a-team-budget'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/team-budgets/feature-set-a-team-budget'
            )
          ).SetATeamBudgetPage,
      },
    ],
  },
];
