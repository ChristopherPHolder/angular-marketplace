import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * How somebody pays.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/payments'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment methods',
        resolve: { page: pageLayout('purchase/payments/payment-methods') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/payments/feature-payment-methods'
            )
          ).PaymentMethodsPage,
      },
      {
        path: 'add-a-payment-method',
        title: 'Add a payment method',
        resolve: { page: pageLayout('purchase/payments/add-a-payment-method') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/payments/feature-add-a-payment-method'
            )
          ).AddAPaymentMethodPage,
      },
    ],
  },
];
