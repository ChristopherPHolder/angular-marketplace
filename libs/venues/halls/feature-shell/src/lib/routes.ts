import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where people sit and stand.
 * Only for people with `venues.halls.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/halls'),
      permissionGuard('venues.halls.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Halls',
        resolve: { page: pageLayout('venues/halls/halls') },
        loadComponent: async () =>
          (await import('@marketplace/venues/halls/feature-halls')).HallsPage,
      },
      {
        path: 'hall/:id',
        title: 'Hall',
        resolve: { page: pageLayout('venues/halls/hall') },
        loadComponent: async () =>
          (await import('@marketplace/venues/halls/feature-hall')).HallPage,
      },
      {
        path: 'seating-plan-editor/:id',
        title: 'Seating plan editor',
        canDeactivate: [unsavedGuard],
        resolve: { page: pageLayout('venues/halls/seating-plan-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/halls/feature-seating-plan-editor'
            )
          ).SeatingPlanEditorPage,
      },
    ],
  },
];
