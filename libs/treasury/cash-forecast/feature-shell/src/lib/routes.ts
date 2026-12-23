import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What will come in and go out.
 * Only for people with `treasury.cash-forecast.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/cash-forecast'),
      permissionGuard('treasury.cash-forecast.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cash forecasts',
        resolve: { page: pageLayout('treasury/cash-forecast/cash-forecasts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/cash-forecast/feature-cash-forecasts'
            )
          ).CashForecastsPage,
      },
      {
        path: 'cash-forecast/:id',
        title: 'Cash forecast',
        resolve: { page: pageLayout('treasury/cash-forecast/cash-forecast') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/cash-forecast/feature-cash-forecast'
            )
          ).CashForecastPage,
      },
      {
        path: 'adjust-a-forecast',
        title: 'Adjust a forecast',
        resolve: {
          page: pageLayout('treasury/cash-forecast/adjust-a-forecast'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/cash-forecast/feature-adjust-a-forecast'
            )
          ).AdjustAForecastPage,
      },
      {
        path: 'runway',
        title: 'Runway',
        resolve: { page: pageLayout('treasury/cash-forecast/runway') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/cash-forecast/feature-runway'))
            .RunwayPage,
      },
      {
        path: 'add-an-expected-payment',
        title: 'Add an expected payment',
        resolve: {
          page: pageLayout('treasury/cash-forecast/add-an-expected-payment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/cash-forecast/feature-add-an-expected-payment'
            )
          ).AddAnExpectedPaymentPage,
      },
    ],
  },
];
