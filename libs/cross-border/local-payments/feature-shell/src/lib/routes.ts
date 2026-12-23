import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the local payments of a page show.
 * Only for people with `cross-border.local-payments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/local-payments'),
      permissionGuard('cross-border.local-payments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment methods by country',
        resolve: {
          page: pageLayout(
            'cross-border/local-payments/payment-methods-by-country',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-payments/feature-payment-methods-by-country'
            )
          ).PaymentMethodsByCountryPage,
      },
      {
        path: 'local-payment-method/:id',
        title: 'Local payment method',
        resolve: {
          page: pageLayout('cross-border/local-payments/local-payment-method'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-payments/feature-local-payment-method'
            )
          ).LocalPaymentMethodPage,
      },
      {
        path: 'enable-a-payment-method',
        title: 'Enable a payment method',
        resolve: {
          page: pageLayout(
            'cross-border/local-payments/enable-a-payment-method',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-payments/feature-enable-a-payment-method'
            )
          ).EnableAPaymentMethodPage,
      },
      {
        path: 'method-acceptance',
        title: 'Method acceptance',
        resolve: {
          page: pageLayout('cross-border/local-payments/method-acceptance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-payments/feature-method-acceptance'
            )
          ).MethodAcceptancePage,
      },
      {
        path: 'set-method-order',
        title: 'Set method order',
        resolve: {
          page: pageLayout('cross-border/local-payments/set-method-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-payments/feature-set-method-order'
            )
          ).SetMethodOrderPage,
      },
    ],
  },
];
