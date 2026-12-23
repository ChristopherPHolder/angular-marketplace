import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Companies with a stand.
 * Only for people with `venues.exhibitors.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/exhibitors'),
      permissionGuard('venues.exhibitors.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exhibitors',
        resolve: { page: pageLayout('venues/exhibitors/exhibitors') },
        loadComponent: async () =>
          (await import('@marketplace/venues/exhibitors/feature-exhibitors'))
            .ExhibitorsPage,
      },
      {
        path: 'exhibitor/:id',
        title: 'Exhibitor',
        resolve: { page: pageLayout('venues/exhibitors/exhibitor') },
        loadComponent: async () =>
          (await import('@marketplace/venues/exhibitors/feature-exhibitor'))
            .ExhibitorPage,
      },
      {
        path: 'stand-planner/:id',
        title: 'Stand planner',
        resolve: { page: pageLayout('venues/exhibitors/stand-planner') },
        loadComponent: async () =>
          (await import('@marketplace/venues/exhibitors/feature-stand-planner'))
            .StandPlannerPage,
      },
    ],
  },
];
