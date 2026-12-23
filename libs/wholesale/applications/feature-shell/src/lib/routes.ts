import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Businesses asking to become dealers.
 * Only for people with `wholesale.applications.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/applications'),
      permissionGuard('wholesale.applications.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dealer applications',
        resolve: {
          page: pageLayout('wholesale/applications/dealer-applications'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/applications/feature-dealer-applications'
            )
          ).DealerApplicationsPage,
      },
      {
        path: 'dealer-application/:id',
        title: 'Dealer application',
        resolve: {
          page: pageLayout('wholesale/applications/dealer-application'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/applications/feature-dealer-application'
            )
          ).DealerApplicationPage,
      },
      {
        path: 'apply-as-a-dealer',
        title: 'Apply as a dealer',
        resolve: {
          page: pageLayout('wholesale/applications/apply-as-a-dealer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/applications/feature-apply-as-a-dealer'
            )
          ).ApplyAsADealerPage,
      },
      {
        path: 'application-funnel',
        title: 'Application funnel',
        resolve: {
          page: pageLayout('wholesale/applications/application-funnel'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/applications/feature-application-funnel'
            )
          ).ApplicationFunnelPage,
      },
      {
        path: 'ask-for-more-proof',
        title: 'Ask for more proof',
        resolve: {
          page: pageLayout('wholesale/applications/ask-for-more-proof'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/applications/feature-ask-for-more-proof'
            )
          ).AskForMoreProofPage,
      },
    ],
  },
];
