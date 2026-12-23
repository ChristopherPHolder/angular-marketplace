import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What happened by itself.
 * Only for people with `automation.runs.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('automation.runs.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Runs',
        resolve: { page: pageLayout('automation/runs/runs') },
        loadComponent: async () =>
          (await import('@marketplace/automation/runs/feature-runs')).RunsPage,
      },
      {
        path: ':id',
        title: 'Run',
        resolve: { page: pageLayout('automation/runs/run') },
        loadComponent: async () =>
          (await import('@marketplace/automation/runs/feature-run')).RunPage,
      },
    ],
  },
];
