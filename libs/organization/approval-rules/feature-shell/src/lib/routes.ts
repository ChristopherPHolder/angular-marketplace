import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Who must agree before money is spent.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/approval-rules'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Approval rules',
        resolve: {
          page: pageLayout('organization/approval-rules/approval-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/approval-rules/feature-approval-rules'
            )
          ).ApprovalRulesPage,
      },
      {
        path: 'approval-rule/:id',
        title: 'Approval rule',
        resolve: {
          page: pageLayout('organization/approval-rules/approval-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/approval-rules/feature-approval-rule'
            )
          ).ApprovalRulePage,
      },
      {
        path: 'write-an-approval-rule',
        title: 'Write an approval rule',
        resolve: {
          page: pageLayout(
            'organization/approval-rules/write-an-approval-rule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/approval-rules/feature-write-an-approval-rule'
            )
          ).WriteAnApprovalRulePage,
      },
      {
        path: 'approval-paths',
        title: 'Approval paths',
        resolve: {
          page: pageLayout('organization/approval-rules/approval-paths'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/approval-rules/feature-approval-paths'
            )
          ).ApprovalPathsPage,
      },
      {
        path: 'test-an-approval-rule',
        title: 'Test an approval rule',
        resolve: {
          page: pageLayout('organization/approval-rules/test-an-approval-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/approval-rules/feature-test-an-approval-rule'
            )
          ).TestAnApprovalRulePage,
      },
    ],
  },
];
