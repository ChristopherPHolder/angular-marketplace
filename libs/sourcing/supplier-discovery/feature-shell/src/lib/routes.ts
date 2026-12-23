import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finding companies you do not buy from yet.
 * Only for people with `sourcing.supplier-discovery.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/supplier-discovery'),
      permissionGuard('sourcing.supplier-discovery.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier search results',
        resolve: {
          page: pageLayout(
            'sourcing/supplier-discovery/supplier-search-results',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-discovery/feature-supplier-search-results'
            )
          ).SupplierSearchResultsPage,
      },
      {
        path: 'supplier-candidate/:id',
        title: 'Supplier candidate',
        resolve: {
          page: pageLayout('sourcing/supplier-discovery/supplier-candidate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-discovery/feature-supplier-candidate'
            )
          ).SupplierCandidatePage,
      },
      {
        path: 'describe-what-you-need',
        title: 'Describe what you need',
        resolve: {
          page: pageLayout(
            'sourcing/supplier-discovery/describe-what-you-need',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-discovery/feature-describe-what-you-need'
            )
          ).DescribeWhatYouNeedPage,
      },
      {
        path: 'market-coverage',
        title: 'Market coverage',
        resolve: {
          page: pageLayout('sourcing/supplier-discovery/market-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-discovery/feature-market-coverage'
            )
          ).MarketCoveragePage,
      },
      {
        path: 'invite-a-candidate',
        title: 'Invite a candidate',
        resolve: {
          page: pageLayout('sourcing/supplier-discovery/invite-a-candidate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-discovery/feature-invite-a-candidate'
            )
          ).InviteACandidatePage,
      },
    ],
  },
];
