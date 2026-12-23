import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the reasons of a page show.
 * Only for people with `returns-center.reasons.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/reasons'),
      permissionGuard('returns-center.reasons.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Return reasons',
        resolve: { page: pageLayout('returns-center/reasons/return-reasons') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/reasons/feature-return-reasons'
            )
          ).ReturnReasonsPage,
      },
      {
        path: 'return-reason/:id',
        title: 'Return reason',
        resolve: { page: pageLayout('returns-center/reasons/return-reason') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/reasons/feature-return-reason'
            )
          ).ReturnReasonPage,
      },
      {
        path: 'add-a-return-reason',
        title: 'Add a return reason',
        resolve: {
          page: pageLayout('returns-center/reasons/add-a-return-reason'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/reasons/feature-add-a-return-reason'
            )
          ).AddAReturnReasonPage,
      },
      {
        path: 'reason-trends',
        title: 'Reason trends',
        resolve: { page: pageLayout('returns-center/reasons/reason-trends') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/reasons/feature-reason-trends'
            )
          ).ReasonTrendsPage,
      },
      {
        path: 'merge-reasons',
        title: 'Merge reasons',
        resolve: { page: pageLayout('returns-center/reasons/merge-reasons') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/reasons/feature-merge-reasons'
            )
          ).MergeReasonsPage,
      },
    ],
  },
];
