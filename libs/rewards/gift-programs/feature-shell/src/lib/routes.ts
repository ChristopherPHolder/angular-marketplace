import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the gift programs of a page show.
 * Only for people with `rewards.gift-programs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/gift-programs'),
      permissionGuard('rewards.gift-programs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Corporate gift programs',
        resolve: {
          page: pageLayout('rewards/gift-programs/corporate-gift-programs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/gift-programs/feature-corporate-gift-programs'
            )
          ).CorporateGiftProgramsPage,
      },
      {
        path: 'gift-program/:id',
        title: 'Gift program',
        resolve: { page: pageLayout('rewards/gift-programs/gift-program') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/gift-programs/feature-gift-program'
            )
          ).GiftProgramPage,
      },
      {
        path: 'set-up-a-gift-program',
        title: 'Set up a gift program',
        resolve: {
          page: pageLayout('rewards/gift-programs/set-up-a-gift-program'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/gift-programs/feature-set-up-a-gift-program'
            )
          ).SetUpAGiftProgramPage,
      },
      {
        path: 'gift-spend',
        title: 'Gift spend',
        resolve: { page: pageLayout('rewards/gift-programs/gift-spend') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/gift-programs/feature-gift-spend'
            )
          ).GiftSpendPage,
      },
      {
        path: 'send-gifts-in-bulk',
        title: 'Send gifts in bulk',
        resolve: {
          page: pageLayout('rewards/gift-programs/send-gifts-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/gift-programs/feature-send-gifts-in-bulk'
            )
          ).SendGiftsInBulkPage,
      },
    ],
  },
];
