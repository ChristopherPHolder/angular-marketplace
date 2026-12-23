import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the labels of a page show.
 * Only for people with `returns-center.labels.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/labels'),
      permissionGuard('returns-center.labels.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Return labels',
        resolve: { page: pageLayout('returns-center/labels/return-labels') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/labels/feature-return-labels'
            )
          ).ReturnLabelsPage,
      },
      {
        path: 'return-label/:id',
        title: 'Return label',
        resolve: { page: pageLayout('returns-center/labels/return-label') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/labels/feature-return-label'
            )
          ).ReturnLabelPage,
      },
      {
        path: 'issue-a-return-label',
        title: 'Issue a return label',
        resolve: {
          page: pageLayout('returns-center/labels/issue-a-return-label'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/labels/feature-issue-a-return-label'
            )
          ).IssueAReturnLabelPage,
      },
      {
        path: 'label-cost',
        title: 'Label cost',
        resolve: { page: pageLayout('returns-center/labels/label-cost') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/labels/feature-label-cost'
            )
          ).LabelCostPage,
      },
      {
        path: 'set-label-rules',
        title: 'Set label rules',
        resolve: { page: pageLayout('returns-center/labels/set-label-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/labels/feature-set-label-rules'
            )
          ).SetLabelRulesPage,
      },
    ],
  },
];
