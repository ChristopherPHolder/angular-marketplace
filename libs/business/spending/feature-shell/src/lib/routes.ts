import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Where the money of a company goes.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/spending'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Spending report',
        resolve: { page: pageLayout('business/spending/spending-report') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/spending/feature-spending-report'
            )
          ).SpendingReportPage,
      },
    ],
  },
];
