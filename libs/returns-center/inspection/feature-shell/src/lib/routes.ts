import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking at what came back and judging it.
 * Only for people with `returns-center.inspection.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/inspection'),
      permissionGuard('returns-center.inspection.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Inspection queue',
        resolve: {
          page: pageLayout('returns-center/inspection/inspection-queue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/inspection/feature-inspection-queue'
            )
          ).InspectionQueuePage,
      },
      {
        path: 'inspection-result/:id',
        title: 'Inspection result',
        resolve: {
          page: pageLayout('returns-center/inspection/inspection-result'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/inspection/feature-inspection-result'
            )
          ).InspectionResultPage,
      },
      {
        path: 'grade-a-returned-item',
        title: 'Grade a returned item',
        resolve: {
          page: pageLayout('returns-center/inspection/grade-a-returned-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/inspection/feature-grade-a-returned-item'
            )
          ).GradeAReturnedItemPage,
      },
      {
        path: 'grade-mix',
        title: 'Grade mix',
        resolve: { page: pageLayout('returns-center/inspection/grade-mix') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/inspection/feature-grade-mix'
            )
          ).GradeMixPage,
      },
      {
        path: 'set-grading-criteria',
        title: 'Set grading criteria',
        resolve: {
          page: pageLayout('returns-center/inspection/set-grading-criteria'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/inspection/feature-set-grading-criteria'
            )
          ).SetGradingCriteriaPage,
      },
    ],
  },
];
