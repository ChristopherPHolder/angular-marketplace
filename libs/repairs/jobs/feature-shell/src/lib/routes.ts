import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Repairs from start to end.
 * Only for people with `repairs.jobs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/jobs'),
      permissionGuard('repairs.jobs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Repairs',
        resolve: { page: pageLayout('repairs/jobs/repairs') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/jobs/feature-repairs'))
            .RepairsPage,
      },
      {
        path: 'repair/:id',
        title: 'Repair',
        resolve: { page: pageLayout('repairs/jobs/repair') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/jobs/feature-repair')).RepairPage,
      },
      {
        path: 'work-on-a-repair/:id',
        title: 'Work on a repair',
        resolve: { page: pageLayout('repairs/jobs/work-on-a-repair') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/jobs/feature-work-on-a-repair'))
            .WorkOnARepairPage,
      },
    ],
  },
];
