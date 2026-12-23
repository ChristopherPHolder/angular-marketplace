import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Returns brought to the store.
 * Only for people with `stores.counter-returns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/counter-returns'),
      permissionGuard('stores.counter-returns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Returns at the counter',
        resolve: {
          page: pageLayout('stores/counter-returns/returns-at-the-counter'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/counter-returns/feature-returns-at-the-counter'
            )
          ).ReturnsAtTheCounterPage,
      },
      {
        path: 'take-back-an-item',
        title: 'Take back an item',
        resolve: {
          page: pageLayout('stores/counter-returns/take-back-an-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/counter-returns/feature-take-back-an-item'
            )
          ).TakeBackAnItemPage,
      },
    ],
  },
];
