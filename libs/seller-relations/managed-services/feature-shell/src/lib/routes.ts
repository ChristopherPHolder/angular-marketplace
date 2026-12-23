import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Helpers that sellers can hire.
 * Only for people with `seller-relations.managed-services.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/managed-services'),
      permissionGuard('seller-relations.managed-services.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service providers for sellers',
        resolve: {
          page: pageLayout(
            'seller-relations/managed-services/service-providers-for-sellers',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/managed-services/feature-service-providers-for-sellers'
            )
          ).ServiceProvidersForSellersPage,
      },
      {
        path: 'seller-service-provider/:id',
        title: 'Seller service provider',
        resolve: {
          page: pageLayout(
            'seller-relations/managed-services/seller-service-provider',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/managed-services/feature-seller-service-provider'
            )
          ).SellerServiceProviderPage,
      },
      {
        path: 'list-a-service-provider',
        title: 'List a service provider',
        resolve: {
          page: pageLayout(
            'seller-relations/managed-services/list-a-service-provider',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/managed-services/feature-list-a-service-provider'
            )
          ).ListAServiceProviderPage,
      },
      {
        path: 'service-uptake',
        title: 'Service uptake',
        resolve: {
          page: pageLayout('seller-relations/managed-services/service-uptake'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/managed-services/feature-service-uptake'
            )
          ).ServiceUptakePage,
      },
      {
        path: 'match-a-seller-to-help',
        title: 'Match a seller to help',
        resolve: {
          page: pageLayout(
            'seller-relations/managed-services/match-a-seller-to-help',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/managed-services/feature-match-a-seller-to-help'
            )
          ).MatchASellerToHelpPage,
      },
    ],
  },
];
