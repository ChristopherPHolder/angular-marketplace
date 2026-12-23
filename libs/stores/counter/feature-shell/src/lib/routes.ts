import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Selling face to face.
 * Only for people with `stores.counter.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/counter'),
      permissionGuard('stores.counter.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Counter',
        resolve: { page: pageLayout('stores/counter/counter') },
        loadComponent: async () =>
          (await import('@marketplace/stores/counter/feature-counter'))
            .CounterPage,
      },
      {
        path: 'take-a-payment',
        title: 'Take a payment',
        resolve: { page: pageLayout('stores/counter/take-a-payment') },
        loadComponent: async () =>
          (await import('@marketplace/stores/counter/feature-take-a-payment'))
            .TakeAPaymentPage,
      },
      {
        path: 'receipt/:id',
        title: 'Receipt',
        resolve: { page: pageLayout('stores/counter/receipt') },
        loadComponent: async () =>
          (await import('@marketplace/stores/counter/feature-receipt'))
            .ReceiptPage,
      },
    ],
  },
];
