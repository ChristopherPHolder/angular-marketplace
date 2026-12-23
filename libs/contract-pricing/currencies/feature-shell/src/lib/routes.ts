import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Prices kept in more than one currency.
 * Only for people with `contract-pricing.currencies.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/currencies'),
      permissionGuard('contract-pricing.currencies.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Currency price books',
        resolve: {
          page: pageLayout('contract-pricing/currencies/currency-price-books'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/currencies/feature-currency-price-books'
            )
          ).CurrencyPriceBooksPage,
      },
      {
        path: 'currency-price-book/:id',
        title: 'Currency price book',
        resolve: {
          page: pageLayout('contract-pricing/currencies/currency-price-book'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/currencies/feature-currency-price-book'
            )
          ).CurrencyPriceBookPage,
      },
      {
        path: 'add-a-currency-price-book',
        title: 'Add a currency price book',
        resolve: {
          page: pageLayout(
            'contract-pricing/currencies/add-a-currency-price-book',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/currencies/feature-add-a-currency-price-book'
            )
          ).AddACurrencyPriceBookPage,
      },
      {
        path: 'exchange-exposure',
        title: 'Exchange exposure',
        resolve: {
          page: pageLayout('contract-pricing/currencies/exchange-exposure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/currencies/feature-exchange-exposure'
            )
          ).ExchangeExposurePage,
      },
      {
        path: 'set-rounding-rules',
        title: 'Set rounding rules',
        resolve: {
          page: pageLayout('contract-pricing/currencies/set-rounding-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/currencies/feature-set-rounding-rules'
            )
          ).SetRoundingRulesPage,
      },
    ],
  },
];
