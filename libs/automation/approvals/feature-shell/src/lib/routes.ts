import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who has to say yes.
 * Only for people with `automation.approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/approvals'),
      permissionGuard('automation.approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Approval chains',
        resolve: { page: pageLayout('automation/approvals/approval-chains') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/approvals/feature-approval-chains'
            )
          ).ApprovalChainsPage,
      },
      {
        path: 'approval-chain-editor',
        title: 'Approval chain editor',
        resolve: {
          page: pageLayout('automation/approvals/approval-chain-editor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/approvals/feature-approval-chain-editor'
            )
          ).ApprovalChainEditorPage,
      },
      {
        path: 'my-approvals',
        title: 'My approvals',
        resolve: { page: pageLayout('automation/approvals/my-approvals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/approvals/feature-my-approvals'
            )
          ).MyApprovalsPage,
      },
    ],
  },
];
