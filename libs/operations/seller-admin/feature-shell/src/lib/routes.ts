import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking after sellers.
 * Only for people with `operations.seller-admin.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.seller-admin.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sellers',
        resolve: { page: pageLayout('operations/seller-admin/sellers') },
        loadComponent: async () =>
          (await import('@marketplace/operations/seller-admin/feature-sellers'))
            .SellersPage,
      },
      {
        path: 'seller-review/:id',
        title: 'Seller review',
        resolve: { page: pageLayout('operations/seller-admin/seller-review') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/seller-admin/feature-seller-review'
            )
          ).SellerReviewPage,
      },
    ],
  },
];
