import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When something breaks.
 * Only for people with `platform.incidents.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.incidents.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Incidents',
        resolve: { page: pageLayout('platform/incidents/incidents') },
        loadComponent: async () =>
          (await import('@marketplace/platform/incidents/feature-incidents'))
            .IncidentsPage,
      },
    ],
  },
];
