import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What to check, and how closely.
 * Only for people with `quality.inspection-plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/inspection-plans'),
      permissionGuard('quality.inspection-plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Inspection plans',
        resolve: {
          page: pageLayout('quality/inspection-plans/inspection-plans'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/inspection-plans/feature-inspection-plans'
            )
          ).InspectionPlansPage,
      },
      {
        path: 'inspection-plan/:id',
        title: 'Inspection plan',
        resolve: {
          page: pageLayout('quality/inspection-plans/inspection-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/inspection-plans/feature-inspection-plan'
            )
          ).InspectionPlanPage,
      },
      {
        path: 'write-an-inspection-plan',
        title: 'Write an inspection plan',
        resolve: {
          page: pageLayout('quality/inspection-plans/write-an-inspection-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/inspection-plans/feature-write-an-inspection-plan'
            )
          ).WriteAnInspectionPlanPage,
      },
      {
        path: 'inspection-coverage',
        title: 'Inspection coverage',
        resolve: {
          page: pageLayout('quality/inspection-plans/inspection-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/inspection-plans/feature-inspection-coverage'
            )
          ).InspectionCoveragePage,
      },
      {
        path: 'sample-size-rules',
        title: 'Sample size rules',
        resolve: {
          page: pageLayout('quality/inspection-plans/sample-size-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/inspection-plans/feature-sample-size-rules'
            )
          ).SampleSizeRulesPage,
      },
    ],
  },
];
