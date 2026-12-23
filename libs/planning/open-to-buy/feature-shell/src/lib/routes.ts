import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How much money is still free for buying.
 * Only for people with `planning.open-to-buy.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/open-to-buy'),
      permissionGuard('planning.open-to-buy.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Buying budgets',
        resolve: { page: pageLayout('planning/open-to-buy/buying-budgets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/open-to-buy/feature-buying-budgets'
            )
          ).BuyingBudgetsPage,
      },
      {
        path: 'buying-budget/:id',
        title: 'Buying budget',
        resolve: { page: pageLayout('planning/open-to-buy/buying-budget') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/open-to-buy/feature-buying-budget'
            )
          ).BuyingBudgetPage,
      },
      {
        path: 'allocate-buying-budget',
        title: 'Allocate buying budget',
        resolve: {
          page: pageLayout('planning/open-to-buy/allocate-buying-budget'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/open-to-buy/feature-allocate-buying-budget'
            )
          ).AllocateBuyingBudgetPage,
      },
      {
        path: 'open-to-buy',
        title: 'Open to buy',
        resolve: { page: pageLayout('planning/open-to-buy/open-to-buy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/open-to-buy/feature-open-to-buy'
            )
          ).OpenToBuyPage,
      },
      {
        path: 'move-budget-between-categories',
        title: 'Move budget between categories',
        resolve: {
          page: pageLayout(
            'planning/open-to-buy/move-budget-between-categories',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/open-to-buy/feature-move-budget-between-categories'
            )
          ).MoveBudgetBetweenCategoriesPage,
      },
    ],
  },
];
