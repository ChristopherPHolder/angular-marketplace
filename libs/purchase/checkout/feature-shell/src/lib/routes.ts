import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * From a full bag to a paid order.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/checkout')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Checkout',
        resolve: { page: pageLayout('purchase/checkout/checkout') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/checkout/feature-checkout'))
            .CheckoutPage,
      },
      {
        path: 'guest-checkout',
        title: 'Guest checkout',
        resolve: { page: pageLayout('purchase/checkout/guest-checkout') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/checkout/feature-guest-checkout'
            )
          ).GuestCheckoutPage,
      },
      {
        path: 'confirmation/:id',
        title: 'Confirmation',
        resolve: { page: pageLayout('purchase/checkout/confirmation') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/checkout/feature-confirmation'))
            .ConfirmationPage,
      },
    ],
  },
];
