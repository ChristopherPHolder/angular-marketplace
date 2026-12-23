import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Selling more for less.
 * Only for people with `selling.promotions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/promotions'),
      permissionGuard('selling.promotions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Promotions',
        resolve: { page: pageLayout('selling/promotions/promotions') },
        loadComponent: async () =>
          (await import('@marketplace/selling/promotions/feature-promotions'))
            .PromotionsPage,
      },
      {
        path: 'create-a-promotion',
        title: 'Create a promotion',
        resolve: { page: pageLayout('selling/promotions/create-a-promotion') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/promotions/feature-create-a-promotion'
            )
          ).CreateAPromotionPage,
      },
    ],
  },
];
