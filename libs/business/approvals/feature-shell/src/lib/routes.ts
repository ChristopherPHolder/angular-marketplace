import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Saying yes or no to purchases.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/approvals'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Requests to approve',
        resolve: { page: pageLayout('business/approvals/requests-to-approve') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/approvals/feature-requests-to-approve'
            )
          ).RequestsToApprovePage,
      },
      {
        path: 'approval-rules',
        title: 'Approval rules',
        resolve: { page: pageLayout('business/approvals/approval-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/approvals/feature-approval-rules'
            )
          ).ApprovalRulesPage,
      },
    ],
  },
];
