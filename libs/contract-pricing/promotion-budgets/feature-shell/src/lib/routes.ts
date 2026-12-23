import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money set aside for discounts and promotions.
 * Only for people with `contract-pricing.promotion-budgets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/promotion-budgets'),
      permissionGuard('contract-pricing.promotion-budgets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Promotion budgets',
        resolve: {
          page: pageLayout(
            'contract-pricing/promotion-budgets/promotion-budgets',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/promotion-budgets/feature-promotion-budgets'
            )
          ).PromotionBudgetsPage,
      },
      {
        path: 'promotion-budget/:id',
        title: 'Promotion budget',
        resolve: {
          page: pageLayout(
            'contract-pricing/promotion-budgets/promotion-budget',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/promotion-budgets/feature-promotion-budget'
            )
          ).PromotionBudgetPage,
      },
      {
        path: 'open-a-promotion-budget',
        title: 'Open a promotion budget',
        resolve: {
          page: pageLayout(
            'contract-pricing/promotion-budgets/open-a-promotion-budget',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/promotion-budgets/feature-open-a-promotion-budget'
            )
          ).OpenAPromotionBudgetPage,
      },
      {
        path: 'budget-burn',
        title: 'Budget burn',
        resolve: {
          page: pageLayout('contract-pricing/promotion-budgets/budget-burn'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/promotion-budgets/feature-budget-burn'
            )
          ).BudgetBurnPage,
      },
      {
        path: 'move-promotion-money',
        title: 'Move promotion money',
        resolve: {
          page: pageLayout(
            'contract-pricing/promotion-budgets/move-promotion-money',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/promotion-budgets/feature-move-promotion-money'
            )
          ).MovePromotionMoneyPage,
      },
    ],
  },
];
