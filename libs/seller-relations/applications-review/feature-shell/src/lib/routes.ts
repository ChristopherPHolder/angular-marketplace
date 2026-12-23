import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who may start selling.
 * Only for people with `seller-relations.applications-review.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/applications-review'),
      permissionGuard('seller-relations.applications-review.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller applications',
        resolve: {
          page: pageLayout(
            'seller-relations/applications-review/seller-applications',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/applications-review/feature-seller-applications'
            )
          ).SellerApplicationsPage,
      },
      {
        path: 'seller-application/:id',
        title: 'Seller application',
        resolve: {
          page: pageLayout(
            'seller-relations/applications-review/seller-application',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/applications-review/feature-seller-application'
            )
          ).SellerApplicationPage,
      },
      {
        path: 'decide-an-application',
        title: 'Decide an application',
        resolve: {
          page: pageLayout(
            'seller-relations/applications-review/decide-an-application',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/applications-review/feature-decide-an-application'
            )
          ).DecideAnApplicationPage,
      },
      {
        path: 'application-mix',
        title: 'Application mix',
        resolve: {
          page: pageLayout(
            'seller-relations/applications-review/application-mix',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/applications-review/feature-application-mix'
            )
          ).ApplicationMixPage,
      },
      {
        path: 'design-the-application',
        title: 'Design the application',
        resolve: {
          page: pageLayout(
            'seller-relations/applications-review/design-the-application',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/applications-review/feature-design-the-application'
            )
          ).DesignTheApplicationPage,
      },
    ],
  },
];
