import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sizes and colours ordered side by side.
 * Only for people with `wholesale.order-grids.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/order-grids'),
      permissionGuard('wholesale.order-grids.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Order grids',
        resolve: { page: pageLayout('wholesale/order-grids/order-grids') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/order-grids/feature-order-grids'
            )
          ).OrderGridsPage,
      },
      {
        path: 'order-grid/:id',
        title: 'Order grid',
        resolve: { page: pageLayout('wholesale/order-grids/order-grid') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/order-grids/feature-order-grid'
            )
          ).OrderGridPage,
      },
      {
        path: 'build-an-order-grid',
        title: 'Build an order grid',
        resolve: {
          page: pageLayout('wholesale/order-grids/build-an-order-grid'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/order-grids/feature-build-an-order-grid'
            )
          ).BuildAnOrderGridPage,
      },
      {
        path: 'grid-ordering',
        title: 'Grid ordering',
        resolve: { page: pageLayout('wholesale/order-grids/grid-ordering') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/order-grids/feature-grid-ordering'
            )
          ).GridOrderingPage,
      },
      {
        path: 'paste-an-order',
        title: 'Paste an order',
        resolve: { page: pageLayout('wholesale/order-grids/paste-an-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/order-grids/feature-paste-an-order'
            )
          ).PasteAnOrderPage,
      },
    ],
  },
];
