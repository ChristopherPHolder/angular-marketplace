import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Handing parcels to whoever takes them.
 * Only for people with `warehouse.dispatch.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/dispatch'),
      permissionGuard('warehouse.dispatch.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Loading dock',
        resolve: { page: pageLayout('warehouse/dispatch/loading-dock') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/dispatch/feature-loading-dock'))
            .LoadingDockPage,
      },
      {
        path: 'hand-over-to-a-carrier',
        title: 'Hand over to a carrier',
        resolve: {
          page: pageLayout('warehouse/dispatch/hand-over-to-a-carrier'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/dispatch/feature-hand-over-to-a-carrier'
            )
          ).HandOverToACarrierPage,
      },
    ],
  },
];
