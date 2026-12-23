import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Repairs and jobs around the buildings.
 * Only for people with `facilities.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/home'),
      permissionGuard('facilities.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Work orders',
        resolve: { page: pageLayout('facilities/home/work-orders') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/home/feature-work-orders'))
            .WorkOrdersPage,
      },
      {
        path: 'work-order/:id',
        title: 'Work order',
        resolve: { page: pageLayout('facilities/home/work-order') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/home/feature-work-order'))
            .WorkOrderPage,
      },
      {
        path: 'raise-a-work-order',
        title: 'Raise a work order',
        resolve: { page: pageLayout('facilities/home/raise-a-work-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/home/feature-raise-a-work-order'
            )
          ).RaiseAWorkOrderPage,
      },
      {
        path: 'facilities-today',
        title: 'Facilities today',
        resolve: { page: pageLayout('facilities/home/facilities-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/home/feature-facilities-today'
            )
          ).FacilitiesTodayPage,
      },
      {
        path: 'assign-work-orders',
        title: 'Assign work orders',
        resolve: { page: pageLayout('facilities/home/assign-work-orders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/home/feature-assign-work-orders'
            )
          ).AssignWorkOrdersPage,
      },
    ],
  },
];
