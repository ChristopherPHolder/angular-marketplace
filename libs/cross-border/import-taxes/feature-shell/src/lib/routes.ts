import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the import taxes of a page show.
 * Only for people with `cross-border.import-taxes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/import-taxes'),
      permissionGuard('cross-border.import-taxes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Import tax returns',
        resolve: {
          page: pageLayout('cross-border/import-taxes/import-tax-returns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/import-taxes/feature-import-tax-returns'
            )
          ).ImportTaxReturnsPage,
      },
      {
        path: 'import-tax-return/:id',
        title: 'Import tax return',
        resolve: {
          page: pageLayout('cross-border/import-taxes/import-tax-return'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/import-taxes/feature-import-tax-return'
            )
          ).ImportTaxReturnPage,
      },
      {
        path: 'file-an-import-tax-return',
        title: 'File an import tax return',
        resolve: {
          page: pageLayout(
            'cross-border/import-taxes/file-an-import-tax-return',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/import-taxes/feature-file-an-import-tax-return'
            )
          ).FileAnImportTaxReturnPage,
      },
      {
        path: 'tax-by-country',
        title: 'Tax by country',
        resolve: {
          page: pageLayout('cross-border/import-taxes/tax-by-country'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/import-taxes/feature-tax-by-country'
            )
          ).TaxByCountryPage,
      },
      {
        path: 'register-for-a-tax',
        title: 'Register for a tax',
        resolve: {
          page: pageLayout('cross-border/import-taxes/register-for-a-tax'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/import-taxes/feature-register-for-a-tax'
            )
          ).RegisterForATaxPage,
      },
    ],
  },
];
