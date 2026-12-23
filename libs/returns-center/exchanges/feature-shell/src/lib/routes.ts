import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the exchanges of a page show.
 * Only for people with `returns-center.exchanges.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/exchanges'),
      permissionGuard('returns-center.exchanges.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exchanges',
        resolve: { page: pageLayout('returns-center/exchanges/exchanges') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/exchanges/feature-exchanges'
            )
          ).ExchangesPage,
      },
      {
        path: 'exchange/:id',
        title: 'Exchange',
        resolve: { page: pageLayout('returns-center/exchanges/exchange') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/exchanges/feature-exchange'
            )
          ).ExchangePage,
      },
      {
        path: 'offer-an-exchange',
        title: 'Offer an exchange',
        resolve: {
          page: pageLayout('returns-center/exchanges/offer-an-exchange'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/exchanges/feature-offer-an-exchange'
            )
          ).OfferAnExchangePage,
      },
      {
        path: 'exchange-rate',
        title: 'Exchange rate',
        resolve: { page: pageLayout('returns-center/exchanges/exchange-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/exchanges/feature-exchange-rate'
            )
          ).ExchangeRatePage,
      },
      {
        path: 'ship-a-replacement',
        title: 'Ship a replacement',
        resolve: {
          page: pageLayout('returns-center/exchanges/ship-a-replacement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/exchanges/feature-ship-a-replacement'
            )
          ).ShipAReplacementPage,
      },
    ],
  },
];
