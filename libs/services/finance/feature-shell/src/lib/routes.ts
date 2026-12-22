import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Paying over time.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/finance')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Finance calculator',
        resolve: { page: pageLayout('services/finance/finance-calculator') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/finance/feature-finance-calculator'
            )
          ).FinanceCalculatorPage,
      },
      {
        path: 'finance-application',
        title: 'Finance application',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/finance/finance-application') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/finance/feature-finance-application'
            )
          ).FinanceApplicationPage,
      },
      {
        path: 'my-loan/:id',
        title: 'My loan',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/finance/my-loan') },
        loadComponent: async () =>
          (await import('@marketplace/services/finance/feature-my-loan'))
            .MyLoanPage,
      },
    ],
  },
];
