import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The cash drawers.
 * Only for people with `stores.tills.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/tills'),
      permissionGuard('stores.tills.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tills',
        resolve: { page: pageLayout('stores/tills/tills') },
        loadComponent: async () =>
          (await import('@marketplace/stores/tills/feature-tills')).TillsPage,
      },
      {
        path: 'till/:id',
        title: 'Till',
        resolve: { page: pageLayout('stores/tills/till') },
        loadComponent: async () =>
          (await import('@marketplace/stores/tills/feature-till')).TillPage,
      },
      {
        path: 'close-the-till',
        title: 'Close the till',
        resolve: { page: pageLayout('stores/tills/close-the-till') },
        loadComponent: async () =>
          (await import('@marketplace/stores/tills/feature-close-the-till'))
            .CloseTheTillPage,
      },
    ],
  },
];
