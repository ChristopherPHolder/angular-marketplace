import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Planning who drives where.
 * Only for people with `fleet.routes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/routes'),
      permissionGuard('fleet.routes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Routes',
        resolve: { page: pageLayout('fleet/routes/routes') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/routes/feature-routes')).RoutesPage,
      },
      {
        path: 'route/:id',
        title: 'Route',
        resolve: { page: pageLayout('fleet/routes/route') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/routes/feature-route')).RoutePage,
      },
      {
        path: 'plan-a-route',
        title: 'Plan a route',
        resolve: { page: pageLayout('fleet/routes/plan-a-route') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/routes/feature-plan-a-route'))
            .PlanARoutePage,
      },
    ],
  },
];
