import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Being seen for money.
 * Only for people with `advertising.campaigns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('advertising/campaigns'),
      permissionGuard('advertising.campaigns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ad campaigns',
        resolve: { page: pageLayout('advertising/campaigns/ad-campaigns') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/advertising/campaigns/feature-ad-campaigns'
            )
          ).AdCampaignsPage,
      },
      {
        path: 'ad-campaign/:id',
        title: 'Ad campaign',
        resolve: { page: pageLayout('advertising/campaigns/ad-campaign') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/advertising/campaigns/feature-ad-campaign'
            )
          ).AdCampaignPage,
      },
      {
        path: 'create-a-campaign',
        title: 'Create a campaign',
        resolve: {
          page: pageLayout('advertising/campaigns/create-a-campaign'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/advertising/campaigns/feature-create-a-campaign'
            )
          ).CreateACampaignPage,
      },
    ],
  },
];
