import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Making a report step by step.
 * Only for people with `reporting.builder.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/builder'),
      permissionGuard('reporting.builder.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report drafts',
        resolve: { page: pageLayout('reporting/builder/report-drafts') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/builder/feature-report-drafts'))
            .ReportDraftsPage,
      },
      {
        path: 'report-draft/:id',
        title: 'Report draft',
        resolve: { page: pageLayout('reporting/builder/report-draft') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/builder/feature-report-draft'))
            .ReportDraftPage,
      },
      {
        path: 'pick-columns-and-filters',
        title: 'Pick columns and filters',
        resolve: {
          page: pageLayout('reporting/builder/pick-columns-and-filters'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/builder/feature-pick-columns-and-filters'
            )
          ).PickColumnsAndFiltersPage,
      },
      {
        path: 'column-usage',
        title: 'Column usage',
        resolve: { page: pageLayout('reporting/builder/column-usage') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/builder/feature-column-usage'))
            .ColumnUsagePage,
      },
      {
        path: 'add-a-calculated-field',
        title: 'Add a calculated field',
        resolve: {
          page: pageLayout('reporting/builder/add-a-calculated-field'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/builder/feature-add-a-calculated-field'
            )
          ).AddACalculatedFieldPage,
      },
    ],
  },
];
