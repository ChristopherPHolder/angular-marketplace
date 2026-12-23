import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Giving back the old one for credit.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('repairs/trade-in'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Trade in an item',
        resolve: { page: pageLayout('repairs/trade-in/trade-in-an-item') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/trade-in/feature-trade-in-an-item'
            )
          ).TradeInAnItemPage,
      },
      {
        path: 'my-trade-ins',
        title: 'My trade-ins',
        resolve: { page: pageLayout('repairs/trade-in/my-trade-ins') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/trade-in/feature-my-trade-ins'))
            .MyTradeInsPage,
      },
    ],
  },
];
