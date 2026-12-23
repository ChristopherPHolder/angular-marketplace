import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Messages with a goal, a budget and an end.
 * Only for people with `marketing.campaigns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/campaigns'),
      permissionGuard('marketing.campaigns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Campaigns',
        resolve: { page: pageLayout('marketing/campaigns/campaigns') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/campaigns/feature-campaigns'))
            .CampaignsPage,
      },
      {
        path: 'campaign/:id',
        title: 'Campaign',
        resolve: { page: pageLayout('marketing/campaigns/campaign') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/campaigns/feature-campaign'))
            .CampaignPage,
      },
      {
        path: 'campaign-planner',
        title: 'Campaign planner',
        resolve: { page: pageLayout('marketing/campaigns/campaign-planner') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/campaigns/feature-campaign-planner'
            )
          ).CampaignPlannerPage,
      },
    ],
  },
];
