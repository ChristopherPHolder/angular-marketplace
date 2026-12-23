import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Companies that move our customers' money.
 * Only for people with `treasury.payment-providers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/payment-providers'),
      permissionGuard('treasury.payment-providers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment providers',
        resolve: {
          page: pageLayout('treasury/payment-providers/payment-providers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-providers/feature-payment-providers'
            )
          ).PaymentProvidersPage,
      },
      {
        path: 'payment-provider/:id',
        title: 'Payment provider',
        resolve: {
          page: pageLayout('treasury/payment-providers/payment-provider'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-providers/feature-payment-provider'
            )
          ).PaymentProviderPage,
      },
      {
        path: 'add-a-payment-provider',
        title: 'Add a payment provider',
        resolve: {
          page: pageLayout('treasury/payment-providers/add-a-payment-provider'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-providers/feature-add-a-payment-provider'
            )
          ).AddAPaymentProviderPage,
      },
      {
        path: 'provider-costs',
        title: 'Provider costs',
        resolve: {
          page: pageLayout('treasury/payment-providers/provider-costs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-providers/feature-provider-costs'
            )
          ).ProviderCostsPage,
      },
      {
        path: 'change-payment-routing',
        title: 'Change payment routing',
        resolve: {
          page: pageLayout('treasury/payment-providers/change-payment-routing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-providers/feature-change-payment-routing'
            )
          ).ChangePaymentRoutingPage,
      },
    ],
  },
];
