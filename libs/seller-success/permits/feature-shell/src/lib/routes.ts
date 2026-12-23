import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Permission to sell in protected categories.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/permits'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Category permits',
        resolve: {
          page: pageLayout('seller-success/permits/category-permits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/permits/feature-category-permits'
            )
          ).CategoryPermitsPage,
      },
      {
        path: 'category-permit/:id',
        title: 'Category permit',
        resolve: { page: pageLayout('seller-success/permits/category-permit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/permits/feature-category-permit'
            )
          ).CategoryPermitPage,
      },
      {
        path: 'apply-to-sell-a-category',
        title: 'Apply to sell a category',
        resolve: {
          page: pageLayout('seller-success/permits/apply-to-sell-a-category'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/permits/feature-apply-to-sell-a-category'
            )
          ).ApplyToSellACategoryPage,
      },
      {
        path: 'permit-coverage',
        title: 'Permit coverage',
        resolve: { page: pageLayout('seller-success/permits/permit-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/permits/feature-permit-coverage'
            )
          ).PermitCoveragePage,
      },
      {
        path: 'renew-a-permit/:id',
        title: 'Renew a permit',
        resolve: { page: pageLayout('seller-success/permits/renew-a-permit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/permits/feature-renew-a-permit'
            )
          ).RenewAPermitPage,
      },
    ],
  },
];
