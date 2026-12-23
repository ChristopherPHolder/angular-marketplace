import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Price lists and the agreements behind them.
 * Only for people with `contract-pricing.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/home'),
      permissionGuard('contract-pricing.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Price lists',
        resolve: { page: pageLayout('contract-pricing/home/price-lists') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/home/feature-price-lists'
            )
          ).PriceListsPage,
      },
      {
        path: 'price-list/:id',
        title: 'Price list',
        resolve: { page: pageLayout('contract-pricing/home/price-list') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/home/feature-price-list'
            )
          ).PriceListPage,
      },
      {
        path: 'create-a-price-list',
        title: 'Create a price list',
        resolve: {
          page: pageLayout('contract-pricing/home/create-a-price-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/home/feature-create-a-price-list'
            )
          ).CreateAPriceListPage,
      },
      {
        path: 'pricing-overview',
        title: 'Pricing overview',
        resolve: { page: pageLayout('contract-pricing/home/pricing-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/home/feature-pricing-overview'
            )
          ).PricingOverviewPage,
      },
      {
        path: 'copy-a-price-list',
        title: 'Copy a price list',
        resolve: {
          page: pageLayout('contract-pricing/home/copy-a-price-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/home/feature-copy-a-price-list'
            )
          ).CopyAPriceListPage,
      },
    ],
  },
];
