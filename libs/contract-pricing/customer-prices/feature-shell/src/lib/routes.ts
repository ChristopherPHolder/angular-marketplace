import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Prices agreed with one customer.
 * Only for people with `contract-pricing.customer-prices.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/customer-prices'),
      permissionGuard('contract-pricing.customer-prices.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customer prices',
        resolve: {
          page: pageLayout('contract-pricing/customer-prices/customer-prices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/customer-prices/feature-customer-prices'
            )
          ).CustomerPricesPage,
      },
      {
        path: 'customer-price-sheet/:id',
        title: 'Customer price sheet',
        resolve: {
          page: pageLayout(
            'contract-pricing/customer-prices/customer-price-sheet',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/customer-prices/feature-customer-price-sheet'
            )
          ).CustomerPriceSheetPage,
      },
      {
        path: 'add-a-customer-price',
        title: 'Add a customer price',
        resolve: {
          page: pageLayout(
            'contract-pricing/customer-prices/add-a-customer-price',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/customer-prices/feature-add-a-customer-price'
            )
          ).AddACustomerPricePage,
      },
      {
        path: 'customer-margin',
        title: 'Customer margin',
        resolve: {
          page: pageLayout('contract-pricing/customer-prices/customer-margin'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/customer-prices/feature-customer-margin'
            )
          ).CustomerMarginPage,
      },
      {
        path: 'import-customer-prices',
        title: 'Import customer prices',
        resolve: {
          page: pageLayout(
            'contract-pricing/customer-prices/import-customer-prices',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/customer-prices/feature-import-customer-prices'
            )
          ).ImportCustomerPricesPage,
      },
    ],
  },
];
