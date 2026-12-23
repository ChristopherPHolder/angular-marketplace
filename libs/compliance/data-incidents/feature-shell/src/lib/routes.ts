import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When data went somewhere it should not.
 * Only for people with `compliance.data-incidents.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/data-incidents'),
      permissionGuard('compliance.data-incidents.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Data incidents',
        resolve: {
          page: pageLayout('compliance/data-incidents/data-incidents'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/data-incidents/feature-data-incidents'
            )
          ).DataIncidentsPage,
      },
      {
        path: 'data-incident/:id',
        title: 'Data incident',
        resolve: {
          page: pageLayout('compliance/data-incidents/data-incident'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/data-incidents/feature-data-incident'
            )
          ).DataIncidentPage,
      },
      {
        path: 'report-a-data-incident',
        title: 'Report a data incident',
        resolve: {
          page: pageLayout('compliance/data-incidents/report-a-data-incident'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/data-incidents/feature-report-a-data-incident'
            )
          ).ReportADataIncidentPage,
      },
    ],
  },
];
