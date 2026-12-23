import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Outside firms working on projects.
 * Only for people with `projects.vendors-on-projects.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/vendors-on-projects'),
      permissionGuard('projects.vendors-on-projects.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Project vendors',
        resolve: {
          page: pageLayout('projects/vendors-on-projects/project-vendors'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/vendors-on-projects/feature-project-vendors'
            )
          ).ProjectVendorsPage,
      },
      {
        path: 'project-vendor/:id',
        title: 'Project vendor',
        resolve: {
          page: pageLayout('projects/vendors-on-projects/project-vendor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/vendors-on-projects/feature-project-vendor'
            )
          ).ProjectVendorPage,
      },
      {
        path: 'engage-a-vendor',
        title: 'Engage a vendor',
        resolve: {
          page: pageLayout('projects/vendors-on-projects/engage-a-vendor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/vendors-on-projects/feature-engage-a-vendor'
            )
          ).EngageAVendorPage,
      },
      {
        path: 'vendor-spend',
        title: 'Vendor spend',
        resolve: {
          page: pageLayout('projects/vendors-on-projects/vendor-spend'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/vendors-on-projects/feature-vendor-spend'
            )
          ).VendorSpendPage,
      },
      {
        path: 'accept-a-deliverable',
        title: 'Accept a deliverable',
        resolve: {
          page: pageLayout('projects/vendors-on-projects/accept-a-deliverable'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/vendors-on-projects/feature-accept-a-deliverable'
            )
          ).AcceptADeliverablePage,
      },
    ],
  },
];
