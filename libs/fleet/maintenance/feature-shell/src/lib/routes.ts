import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Keeping vehicles safe.
 * Only for people with `fleet.maintenance.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/maintenance'),
      permissionGuard('fleet.maintenance.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Maintenance plan',
        resolve: { page: pageLayout('fleet/maintenance/maintenance-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/maintenance/feature-maintenance-plan'
            )
          ).MaintenancePlanPage,
      },
      {
        path: 'report-a-defect',
        title: 'Report a defect',
        resolve: { page: pageLayout('fleet/maintenance/report-a-defect') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/maintenance/feature-report-a-defect'
            )
          ).ReportADefectPage,
      },
    ],
  },
];
