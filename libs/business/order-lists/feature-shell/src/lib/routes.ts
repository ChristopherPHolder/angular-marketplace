import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Things a company buys again and again.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/order-lists'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Order lists',
        resolve: { page: pageLayout('business/order-lists/order-lists') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/order-lists/feature-order-lists'
            )
          ).OrderListsPage,
      },
      {
        path: 'order-list/:id',
        title: 'Order list',
        resolve: { page: pageLayout('business/order-lists/order-list') },
        loadComponent: async () =>
          (await import('@marketplace/business/order-lists/feature-order-list'))
            .OrderListPage,
      },
      {
        path: 'edit-an-order-list/:id',
        title: 'Edit an order list',
        resolve: {
          page: pageLayout('business/order-lists/edit-an-order-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/order-lists/feature-edit-an-order-list'
            )
          ).EditAnOrderListPage,
      },
    ],
  },
];
