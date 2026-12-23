import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Tax we collect as the marketplace.
 * Only for people with `commissions.tax-collection.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/tax-collection'),
      permissionGuard('commissions.tax-collection.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Marketplace tax lines',
        resolve: {
          page: pageLayout('commissions/tax-collection/marketplace-tax-lines'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/tax-collection/feature-marketplace-tax-lines'
            )
          ).MarketplaceTaxLinesPage,
      },
      {
        path: 'tax-line/:id',
        title: 'Tax line',
        resolve: { page: pageLayout('commissions/tax-collection/tax-line') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/tax-collection/feature-tax-line'
            )
          ).TaxLinePage,
      },
      {
        path: 'set-a-tax-responsibility',
        title: 'Set a tax responsibility',
        resolve: {
          page: pageLayout(
            'commissions/tax-collection/set-a-tax-responsibility',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/tax-collection/feature-set-a-tax-responsibility'
            )
          ).SetATaxResponsibilityPage,
      },
      {
        path: 'collected-tax',
        title: 'Collected tax',
        resolve: {
          page: pageLayout('commissions/tax-collection/collected-tax'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/tax-collection/feature-collected-tax'
            )
          ).CollectedTaxPage,
      },
      {
        path: 'file-a-marketplace-return',
        title: 'File a marketplace return',
        resolve: {
          page: pageLayout(
            'commissions/tax-collection/file-a-marketplace-return',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/tax-collection/feature-file-a-marketplace-return'
            )
          ).FileAMarketplaceReturnPage,
      },
    ],
  },
];
