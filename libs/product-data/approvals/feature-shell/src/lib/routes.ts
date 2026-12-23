import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A second look before it goes out.
 * Only for people with `product-data.approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/approvals'),
      permissionGuard('product-data.approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to approve',
        resolve: {
          page: pageLayout('product-data/approvals/items-to-approve'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/approvals/feature-items-to-approve'
            )
          ).ItemsToApprovePage,
      },
      {
        path: 'approve-an-item/:id',
        title: 'Approve an item',
        resolve: { page: pageLayout('product-data/approvals/approve-an-item') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/approvals/feature-approve-an-item'
            )
          ).ApproveAnItemPage,
      },
    ],
  },
];
