import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money before the sale.
 * Only for people with `earnings.seller-credit.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/seller-credit'),
      permissionGuard('earnings.seller-credit.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller credit',
        resolve: { page: pageLayout('earnings/seller-credit/seller-credit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/earnings/seller-credit/feature-seller-credit'
            )
          ).SellerCreditPage,
      },
      {
        path: 'credit-application',
        title: 'Credit application',
        resolve: {
          page: pageLayout('earnings/seller-credit/credit-application'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/earnings/seller-credit/feature-credit-application'
            )
          ).CreditApplicationPage,
      },
    ],
  },
];
