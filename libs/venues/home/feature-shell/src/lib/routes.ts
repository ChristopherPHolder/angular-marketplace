import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What happens today, and what still needs somebody.
 * Only for people with `venues.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('venues/home'), permissionGuard('venues.home.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Events today',
        resolve: { page: pageLayout('venues/home/events-today') },
        loadComponent: async () =>
          (await import('@marketplace/venues/home/feature-events-today'))
            .EventsTodayPage,
      },
    ],
  },
];
