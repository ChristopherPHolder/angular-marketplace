import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money and material for dealers who advertise with us.
 * Only for people with `wholesale.marketing-support.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/marketing-support'),
      permissionGuard('wholesale.marketing-support.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Co-marketing funds',
        resolve: {
          page: pageLayout('wholesale/marketing-support/co-marketing-funds'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/marketing-support/feature-co-marketing-funds'
            )
          ).CoMarketingFundsPage,
      },
      {
        path: 'co-marketing-request/:id',
        title: 'Co-marketing request',
        resolve: {
          page: pageLayout('wholesale/marketing-support/co-marketing-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/marketing-support/feature-co-marketing-request'
            )
          ).CoMarketingRequestPage,
      },
      {
        path: 'claim-marketing-funds',
        title: 'Claim marketing funds',
        resolve: {
          page: pageLayout('wholesale/marketing-support/claim-marketing-funds'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/marketing-support/feature-claim-marketing-funds'
            )
          ).ClaimMarketingFundsPage,
      },
      {
        path: 'fund-usage',
        title: 'Fund usage',
        resolve: { page: pageLayout('wholesale/marketing-support/fund-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/marketing-support/feature-fund-usage'
            )
          ).FundUsagePage,
      },
      {
        path: 'share-dealer-materials',
        title: 'Share dealer materials',
        resolve: {
          page: pageLayout(
            'wholesale/marketing-support/share-dealer-materials',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/marketing-support/feature-share-dealer-materials'
            )
          ).ShareDealerMaterialsPage,
      },
    ],
  },
];
