import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What sellers can do in a market, what it costs, and what buyers go through.
 * Only for people with `studio.selling-rules.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.selling-rules.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ways to sell',
        resolve: { page: pageLayout('studio/selling-rules/ways-to-sell') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/selling-rules/feature-ways-to-sell'
            )
          ).WaysToSellPage,
      },
      {
        path: 'fees-and-limits',
        title: 'Fees and limits',
        resolve: { page: pageLayout('studio/selling-rules/fees-and-limits') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/selling-rules/feature-fees-and-limits'
            )
          ).FeesAndLimitsPage,
      },
      {
        path: 'sale-steps',
        title: 'Steps of a sale',
        resolve: { page: pageLayout('studio/selling-rules/sale-steps') },
        loadComponent: async () =>
          (await import('@marketplace/studio/selling-rules/feature-sale-steps'))
            .SaleStepsPage,
      },
      {
        path: 'checkout-steps',
        title: 'Steps of the checkout',
        resolve: { page: pageLayout('studio/selling-rules/checkout-steps') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/selling-rules/feature-checkout-steps'
            )
          ).CheckoutStepsPage,
      },
    ],
  },
];
