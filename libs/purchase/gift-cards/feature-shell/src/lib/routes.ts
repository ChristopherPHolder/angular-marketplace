import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Money to give away.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/gift-cards')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Buy a gift card',
        resolve: { page: pageLayout('purchase/gift-cards/buy-a-gift-card') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/gift-cards/feature-buy-a-gift-card'
            )
          ).BuyAGiftCardPage,
      },
      {
        path: 'redeem-a-gift-card',
        title: 'Redeem a gift card',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('purchase/gift-cards/redeem-a-gift-card') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/gift-cards/feature-redeem-a-gift-card'
            )
          ).RedeemAGiftCardPage,
      },
    ],
  },
];
