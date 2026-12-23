import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Turning accepted offers into orders.
 * Only for people with `quoting.order-conversion.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/order-conversion'),
      permissionGuard('quoting.order-conversion.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Accepted quotes',
        resolve: {
          page: pageLayout('quoting/order-conversion/accepted-quotes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/order-conversion/feature-accepted-quotes'
            )
          ).AcceptedQuotesPage,
      },
      {
        path: 'conversion-check/:id',
        title: 'Conversion check',
        resolve: {
          page: pageLayout('quoting/order-conversion/conversion-check'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/order-conversion/feature-conversion-check'
            )
          ).ConversionCheckPage,
      },
      {
        path: 'convert-to-an-order',
        title: 'Convert to an order',
        resolve: {
          page: pageLayout('quoting/order-conversion/convert-to-an-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/order-conversion/feature-convert-to-an-order'
            )
          ).ConvertToAnOrderPage,
      },
      {
        path: 'conversion-funnel',
        title: 'Conversion funnel',
        resolve: {
          page: pageLayout('quoting/order-conversion/conversion-funnel'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/order-conversion/feature-conversion-funnel'
            )
          ).ConversionFunnelPage,
      },
      {
        path: 'fix-conversion-errors',
        title: 'Fix conversion errors',
        resolve: {
          page: pageLayout('quoting/order-conversion/fix-conversion-errors'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/order-conversion/feature-fix-conversion-errors'
            )
          ).FixConversionErrorsPage,
      },
    ],
  },
];
