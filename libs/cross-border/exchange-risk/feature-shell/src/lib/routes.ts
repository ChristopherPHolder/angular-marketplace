import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money in other currencies, and what it might lose.
 * Only for people with `cross-border.exchange-risk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/exchange-risk'),
      permissionGuard('cross-border.exchange-risk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Currency positions',
        resolve: {
          page: pageLayout('cross-border/exchange-risk/currency-positions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/exchange-risk/feature-currency-positions'
            )
          ).CurrencyPositionsPage,
      },
      {
        path: 'currency-position/:id',
        title: 'Currency position',
        resolve: {
          page: pageLayout('cross-border/exchange-risk/currency-position'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/exchange-risk/feature-currency-position'
            )
          ).CurrencyPositionPage,
      },
      {
        path: 'record-a-hedge',
        title: 'Record a hedge',
        resolve: {
          page: pageLayout('cross-border/exchange-risk/record-a-hedge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/exchange-risk/feature-record-a-hedge'
            )
          ).RecordAHedgePage,
      },
      {
        path: 'exposure-overview',
        title: 'Exposure overview',
        resolve: {
          page: pageLayout('cross-border/exchange-risk/exposure-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/exchange-risk/feature-exposure-overview'
            )
          ).ExposureOverviewPage,
      },
      {
        path: 'set-a-settlement-currency',
        title: 'Set a settlement currency',
        resolve: {
          page: pageLayout(
            'cross-border/exchange-risk/set-a-settlement-currency',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/exchange-risk/feature-set-a-settlement-currency'
            )
          ).SetASettlementCurrencyPage,
      },
    ],
  },
];
