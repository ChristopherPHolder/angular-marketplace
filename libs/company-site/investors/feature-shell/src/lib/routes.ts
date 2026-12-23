import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What owners of the company need to know.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/investors')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Investors',
        resolve: { page: pageLayout('company-site/investors/investors') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/investors/feature-investors'
            )
          ).InvestorsPage,
      },
      {
        path: 'financial-reports',
        title: 'Financial reports',
        resolve: {
          page: pageLayout('company-site/investors/financial-reports'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/investors/feature-financial-reports'
            )
          ).FinancialReportsPage,
      },
      {
        path: 'share-price',
        title: 'Share price',
        resolve: { page: pageLayout('company-site/investors/share-price') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/investors/feature-share-price'
            )
          ).SharePricePage,
      },
    ],
  },
];
