import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every report, in one place.
 * Only for people with `reporting.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/home'),
      permissionGuard('reporting.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report library',
        resolve: { page: pageLayout('reporting/home/report-library') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/home/feature-report-library'))
            .ReportLibraryPage,
      },
      {
        path: 'report-view/:id',
        title: 'Report view',
        resolve: { page: pageLayout('reporting/home/report-view') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/home/feature-report-view'))
            .ReportViewPage,
      },
      {
        path: 'create-a-report',
        title: 'Create a report',
        resolve: { page: pageLayout('reporting/home/create-a-report') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/home/feature-create-a-report'))
            .CreateAReportPage,
      },
      {
        path: 'reporting-overview',
        title: 'Reporting overview',
        resolve: { page: pageLayout('reporting/home/reporting-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/home/feature-reporting-overview'
            )
          ).ReportingOverviewPage,
      },
      {
        path: 'organise-folders',
        title: 'Organise folders',
        resolve: { page: pageLayout('reporting/home/organise-folders') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/home/feature-organise-folders'))
            .OrganiseFoldersPage,
      },
    ],
  },
];
