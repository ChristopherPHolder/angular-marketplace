import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The markets of a client.
 * Only for people with `studio.markets.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.markets.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Markets',
        resolve: { page: pageLayout('studio/markets/markets') },
        loadComponent: async () =>
          (await import('@marketplace/studio/markets/feature-markets'))
            .MarketsPage,
      },
      {
        path: 'market-settings/:id',
        title: 'Market settings',
        resolve: { page: pageLayout('studio/markets/market-settings') },
        loadComponent: async () =>
          (await import('@marketplace/studio/markets/feature-market-settings'))
            .MarketSettingsPage,
      },
      {
        path: 'create-a-market',
        title: 'Create a market',
        resolve: { page: pageLayout('studio/markets/create-a-market') },
        loadComponent: async () =>
          (await import('@marketplace/studio/markets/feature-create-a-market'))
            .CreateAMarketPage,
      },
    ],
  },
];
