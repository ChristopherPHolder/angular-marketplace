import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Prices that follow the market.
 * Only for people with `selling.repricing.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/repricing'),
      permissionGuard('selling.repricing.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pricing rules',
        resolve: { page: pageLayout('selling/repricing/pricing-rules') },
        loadComponent: async () =>
          (await import('@marketplace/selling/repricing/feature-pricing-rules'))
            .PricingRulesPage,
      },
      {
        path: 'price-suggestions',
        title: 'Price suggestions',
        resolve: { page: pageLayout('selling/repricing/price-suggestions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/repricing/feature-price-suggestions'
            )
          ).PriceSuggestionsPage,
      },
    ],
  },
];
