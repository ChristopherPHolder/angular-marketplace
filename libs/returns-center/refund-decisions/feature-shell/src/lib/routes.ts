import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the refund decisions of a page show.
 * Only for people with `returns-center.refund-decisions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/refund-decisions'),
      permissionGuard('returns-center.refund-decisions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pending refunds',
        resolve: {
          page: pageLayout('returns-center/refund-decisions/pending-refunds'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/refund-decisions/feature-pending-refunds'
            )
          ).PendingRefundsPage,
      },
      {
        path: 'refund-decision/:id',
        title: 'Refund decision',
        resolve: {
          page: pageLayout('returns-center/refund-decisions/refund-decision'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/refund-decisions/feature-refund-decision'
            )
          ).RefundDecisionPage,
      },
      {
        path: 'approve-a-partial-refund',
        title: 'Approve a partial refund',
        resolve: {
          page: pageLayout(
            'returns-center/refund-decisions/approve-a-partial-refund',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/refund-decisions/feature-approve-a-partial-refund'
            )
          ).ApproveAPartialRefundPage,
      },
      {
        path: 'refund-cost',
        title: 'Refund cost',
        resolve: {
          page: pageLayout('returns-center/refund-decisions/refund-cost'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/refund-decisions/feature-refund-cost'
            )
          ).RefundCostPage,
      },
      {
        path: 'set-automatic-refunds',
        title: 'Set automatic refunds',
        resolve: {
          page: pageLayout(
            'returns-center/refund-decisions/set-automatic-refunds',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/refund-decisions/feature-set-automatic-refunds'
            )
          ).SetAutomaticRefundsPage,
      },
    ],
  },
];
