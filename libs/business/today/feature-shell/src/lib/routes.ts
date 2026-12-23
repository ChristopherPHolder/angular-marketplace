import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Buying for a company, at a glance.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/today'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company purchasing',
        resolve: { page: pageLayout('business/today/company-purchasing') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/today/feature-company-purchasing'
            )
          ).CompanyPurchasingPage,
      },
    ],
  },
];
