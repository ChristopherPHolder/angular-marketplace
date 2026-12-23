import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Places nobody can buy yet.
 * Only for people with `venues.holds.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/holds'),
      permissionGuard('venues.holds.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Held places',
        resolve: { page: pageLayout('venues/holds/held-places') },
        loadComponent: async () =>
          (await import('@marketplace/venues/holds/feature-held-places'))
            .HeldPlacesPage,
      },
      {
        path: 'hold-places/:id',
        title: 'Hold places',
        resolve: { page: pageLayout('venues/holds/hold-places') },
        loadComponent: async () =>
          (await import('@marketplace/venues/holds/feature-hold-places'))
            .HoldPlacesPage,
      },
    ],
  },
];
