import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the preorders of a page show.
 * Only for people with `fulfilment.preorders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/preorders'),
      permissionGuard('fulfilment.preorders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Preorder campaigns',
        resolve: {
          page: pageLayout('fulfilment/preorders/preorder-campaigns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/preorders/feature-preorder-campaigns'
            )
          ).PreorderCampaignsPage,
      },
      {
        path: 'preorder-campaign/:id',
        title: 'Preorder campaign',
        resolve: { page: pageLayout('fulfilment/preorders/preorder-campaign') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/preorders/feature-preorder-campaign'
            )
          ).PreorderCampaignPage,
      },
      {
        path: 'open-a-preorder',
        title: 'Open a preorder',
        resolve: { page: pageLayout('fulfilment/preorders/open-a-preorder') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/preorders/feature-open-a-preorder'
            )
          ).OpenAPreorderPage,
      },
      {
        path: 'preorder-demand',
        title: 'Preorder demand',
        resolve: { page: pageLayout('fulfilment/preorders/preorder-demand') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/preorders/feature-preorder-demand'
            )
          ).PreorderDemandPage,
      },
      {
        path: 'allocate-arriving-stock',
        title: 'Allocate arriving stock',
        resolve: {
          page: pageLayout('fulfilment/preorders/allocate-arriving-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/preorders/feature-allocate-arriving-stock'
            )
          ).AllocateArrivingStockPage,
      },
    ],
  },
];
