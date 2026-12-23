import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the exceptions of a page show.
 * Only for people with `fulfilment.exceptions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/exceptions'),
      permissionGuard('fulfilment.exceptions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Order exceptions',
        resolve: { page: pageLayout('fulfilment/exceptions/order-exceptions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/exceptions/feature-order-exceptions'
            )
          ).OrderExceptionsPage,
      },
      {
        path: 'order-exception/:id',
        title: 'Order exception',
        resolve: { page: pageLayout('fulfilment/exceptions/order-exception') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/exceptions/feature-order-exception'
            )
          ).OrderExceptionPage,
      },
      {
        path: 'resolve-an-exception',
        title: 'Resolve an exception',
        resolve: {
          page: pageLayout('fulfilment/exceptions/resolve-an-exception'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/exceptions/feature-resolve-an-exception'
            )
          ).ResolveAnExceptionPage,
      },
      {
        path: 'exception-causes',
        title: 'Exception causes',
        resolve: { page: pageLayout('fulfilment/exceptions/exception-causes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/exceptions/feature-exception-causes'
            )
          ).ExceptionCausesPage,
      },
      {
        path: 'reassign-exceptions',
        title: 'Reassign exceptions',
        resolve: {
          page: pageLayout('fulfilment/exceptions/reassign-exceptions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/exceptions/feature-reassign-exceptions'
            )
          ).ReassignExceptionsPage,
      },
    ],
  },
];
