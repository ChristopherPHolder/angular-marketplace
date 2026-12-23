import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The sellers each manager looks after.
 * Only for people with `seller-relations.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/home'),
      permissionGuard('seller-relations.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller portfolio',
        resolve: { page: pageLayout('seller-relations/home/seller-portfolio') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/home/feature-seller-portfolio'
            )
          ).SellerPortfolioPage,
      },
      {
        path: 'seller-account-file/:id',
        title: 'Seller account file',
        resolve: {
          page: pageLayout('seller-relations/home/seller-account-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/home/feature-seller-account-file'
            )
          ).SellerAccountFilePage,
      },
      {
        path: 'add-a-seller-lead',
        title: 'Add a seller lead',
        resolve: {
          page: pageLayout('seller-relations/home/add-a-seller-lead'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/home/feature-add-a-seller-lead'
            )
          ).AddASellerLeadPage,
      },
      {
        path: 'seller-base',
        title: 'Seller base',
        resolve: { page: pageLayout('seller-relations/home/seller-base') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/home/feature-seller-base'
            )
          ).SellerBasePage,
      },
      {
        path: 'assign-account-managers',
        title: 'Assign account managers',
        resolve: {
          page: pageLayout('seller-relations/home/assign-account-managers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/home/feature-assign-account-managers'
            )
          ).AssignAccountManagersPage,
      },
    ],
  },
];
