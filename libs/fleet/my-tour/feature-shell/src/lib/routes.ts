import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The round of whoever drives it.
 * Only for people with `fleet.my-tour.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/my-tour'),
      permissionGuard('fleet.my-tour.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My tour',
        resolve: { page: pageLayout('fleet/my-tour/my-tour') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/my-tour/feature-my-tour'))
            .MyTourPage,
      },
      {
        path: 'stop/:id',
        title: 'Stop',
        resolve: { page: pageLayout('fleet/my-tour/stop') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/my-tour/feature-stop')).StopPage,
      },
      {
        path: 'proof-of-delivery',
        title: 'Proof of delivery',
        resolve: { page: pageLayout('fleet/my-tour/proof-of-delivery') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/my-tour/feature-proof-of-delivery'))
            .ProofOfDeliveryPage,
      },
    ],
  },
];
