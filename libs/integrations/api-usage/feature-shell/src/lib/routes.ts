import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who calls our interface, and how much.
 * Only for people with `integrations.api-usage.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/api-usage'),
      permissionGuard('integrations.api-usage.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Consumers',
        resolve: { page: pageLayout('integrations/api-usage/consumers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/api-usage/feature-consumers'
            )
          ).ConsumersPage,
      },
      {
        path: 'consumer-usage/:id',
        title: 'Consumer usage',
        resolve: { page: pageLayout('integrations/api-usage/consumer-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/api-usage/feature-consumer-usage'
            )
          ).ConsumerUsagePage,
      },
      {
        path: 'set-a-quota-for-a-consumer',
        title: 'Set a quota for a consumer',
        resolve: {
          page: pageLayout('integrations/api-usage/set-a-quota-for-a-consumer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/api-usage/feature-set-a-quota-for-a-consumer'
            )
          ).SetAQuotaForAConsumerPage,
      },
      {
        path: 'traffic',
        title: 'Traffic',
        resolve: { page: pageLayout('integrations/api-usage/traffic') },
        loadComponent: async () =>
          (await import('@marketplace/integrations/api-usage/feature-traffic'))
            .TrafficPage,
      },
      {
        path: 'block-a-consumer',
        title: 'Block a consumer',
        resolve: {
          page: pageLayout('integrations/api-usage/block-a-consumer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/api-usage/feature-block-a-consumer'
            )
          ).BlockAConsumerPage,
      },
    ],
  },
];
