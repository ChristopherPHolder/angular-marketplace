import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who may see which figures.
 * Only for people with `reporting.access-to-data.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/access-to-data'),
      permissionGuard('reporting.access-to-data.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report permissions',
        resolve: {
          page: pageLayout('reporting/access-to-data/report-permissions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/access-to-data/feature-report-permissions'
            )
          ).ReportPermissionsPage,
      },
      {
        path: 'report-permission/:id',
        title: 'Report permission',
        resolve: {
          page: pageLayout('reporting/access-to-data/report-permission'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/access-to-data/feature-report-permission'
            )
          ).ReportPermissionPage,
      },
      {
        path: 'grant-report-access',
        title: 'Grant report access',
        resolve: {
          page: pageLayout('reporting/access-to-data/grant-report-access'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/access-to-data/feature-grant-report-access'
            )
          ).GrantReportAccessPage,
      },
      {
        path: 'sensitive-data-reach',
        title: 'Sensitive data reach',
        resolve: {
          page: pageLayout('reporting/access-to-data/sensitive-data-reach'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/access-to-data/feature-sensitive-data-reach'
            )
          ).SensitiveDataReachPage,
      },
      {
        path: 'mask-a-column',
        title: 'Mask a column',
        resolve: { page: pageLayout('reporting/access-to-data/mask-a-column') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/access-to-data/feature-mask-a-column'
            )
          ).MaskAColumnPage,
      },
    ],
  },
];
