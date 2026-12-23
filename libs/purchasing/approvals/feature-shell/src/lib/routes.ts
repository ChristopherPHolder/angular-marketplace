import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders that need a second pair of eyes.
 * Only for people with `purchasing.approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/approvals'),
      permissionGuard('purchasing.approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchases to approve',
        resolve: {
          page: pageLayout('purchasing/approvals/purchases-to-approve'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/approvals/feature-purchases-to-approve'
            )
          ).PurchasesToApprovePage,
      },
      {
        path: 'approve-a-purchase/:id',
        title: 'Approve a purchase',
        resolve: {
          page: pageLayout('purchasing/approvals/approve-a-purchase'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/approvals/feature-approve-a-purchase'
            )
          ).ApproveAPurchasePage,
      },
    ],
  },
];
