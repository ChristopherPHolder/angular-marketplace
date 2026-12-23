import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When a supplier lets you down.
 * Only for people with `purchasing.complaints.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/complaints'),
      permissionGuard('purchasing.complaints.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Complaints to suppliers',
        resolve: {
          page: pageLayout('purchasing/complaints/complaints-to-suppliers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/complaints/feature-complaints-to-suppliers'
            )
          ).ComplaintsToSuppliersPage,
      },
      {
        path: 'complaint/:id',
        title: 'Complaint',
        resolve: { page: pageLayout('purchasing/complaints/complaint') },
        loadComponent: async () =>
          (await import('@marketplace/purchasing/complaints/feature-complaint'))
            .ComplaintPage,
      },
      {
        path: 'file-a-complaint',
        title: 'File a complaint',
        resolve: { page: pageLayout('purchasing/complaints/file-a-complaint') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/complaints/feature-file-a-complaint'
            )
          ).FileAComplaintPage,
      },
    ],
  },
];
