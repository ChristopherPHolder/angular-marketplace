import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the premiums of a page show.
 * Only for people with `insurance.premiums.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/premiums'),
      permissionGuard('insurance.premiums.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Premium invoices',
        resolve: { page: pageLayout('insurance/premiums/premium-invoices') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/premiums/feature-premium-invoices'
            )
          ).PremiumInvoicesPage,
      },
      {
        path: 'premium-invoice/:id',
        title: 'Premium invoice',
        resolve: { page: pageLayout('insurance/premiums/premium-invoice') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/premiums/feature-premium-invoice'
            )
          ).PremiumInvoicePage,
      },
      {
        path: 'charge-a-premium',
        title: 'Charge a premium',
        resolve: { page: pageLayout('insurance/premiums/charge-a-premium') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/premiums/feature-charge-a-premium'
            )
          ).ChargeAPremiumPage,
      },
      {
        path: 'premium-collection',
        title: 'Premium collection',
        resolve: { page: pageLayout('insurance/premiums/premium-collection') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/premiums/feature-premium-collection'
            )
          ).PremiumCollectionPage,
      },
      {
        path: 'arrange-instalments',
        title: 'Arrange instalments',
        resolve: { page: pageLayout('insurance/premiums/arrange-instalments') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/premiums/feature-arrange-instalments'
            )
          ).ArrangeInstalmentsPage,
      },
    ],
  },
];
