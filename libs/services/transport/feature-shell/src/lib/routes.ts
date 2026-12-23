import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Getting something large home.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/transport')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Transport quote',
        resolve: { page: pageLayout('services/transport/transport-quote') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/transport/feature-transport-quote'
            )
          ).TransportQuotePage,
      },
      {
        path: 'my-transport/:id',
        title: 'My transport',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/transport/my-transport') },
        loadComponent: async () =>
          (await import('@marketplace/services/transport/feature-my-transport'))
            .MyTransportPage,
      },
    ],
  },
];
