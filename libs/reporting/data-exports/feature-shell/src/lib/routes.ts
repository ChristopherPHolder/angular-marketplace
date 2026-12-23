import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Data taken out as files.
 * Only for people with `reporting.data-exports.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/data-exports'),
      permissionGuard('reporting.data-exports.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exports',
        resolve: { page: pageLayout('reporting/data-exports/exports') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/data-exports/feature-exports'))
            .ExportsPage,
      },
      {
        path: 'export-job/:id',
        title: 'Export job',
        resolve: { page: pageLayout('reporting/data-exports/export-job') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-exports/feature-export-job'
            )
          ).ExportJobPage,
      },
      {
        path: 'request-an-export',
        title: 'Request an export',
        resolve: {
          page: pageLayout('reporting/data-exports/request-an-export'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-exports/feature-request-an-export'
            )
          ).RequestAnExportPage,
      },
      {
        path: 'export-volume',
        title: 'Export volume',
        resolve: { page: pageLayout('reporting/data-exports/export-volume') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-exports/feature-export-volume'
            )
          ).ExportVolumePage,
      },
      {
        path: 'choose-an-export-format',
        title: 'Choose an export format',
        resolve: {
          page: pageLayout('reporting/data-exports/choose-an-export-format'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/data-exports/feature-choose-an-export-format'
            )
          ).ChooseAnExportFormatPage,
      },
    ],
  },
];
