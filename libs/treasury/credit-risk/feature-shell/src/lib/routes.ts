import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How far we trust customers to pay later.
 * Only for people with `treasury.credit-risk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/credit-risk'),
      permissionGuard('treasury.credit-risk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Credit files',
        resolve: { page: pageLayout('treasury/credit-risk/credit-files') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/credit-risk/feature-credit-files'
            )
          ).CreditFilesPage,
      },
      {
        path: 'credit-file/:id',
        title: 'Credit file',
        resolve: { page: pageLayout('treasury/credit-risk/credit-file') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/credit-risk/feature-credit-file'
            )
          ).CreditFilePage,
      },
      {
        path: 'assess-credit',
        title: 'Assess credit',
        resolve: { page: pageLayout('treasury/credit-risk/assess-credit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/credit-risk/feature-assess-credit'
            )
          ).AssessCreditPage,
      },
      {
        path: 'exposure-by-customer',
        title: 'Exposure by customer',
        resolve: {
          page: pageLayout('treasury/credit-risk/exposure-by-customer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/credit-risk/feature-exposure-by-customer'
            )
          ).ExposureByCustomerPage,
      },
      {
        path: 'change-a-credit-limit',
        title: 'Change a credit limit',
        resolve: {
          page: pageLayout('treasury/credit-risk/change-a-credit-limit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/credit-risk/feature-change-a-credit-limit'
            )
          ).ChangeACreditLimitPage,
      },
    ],
  },
];
