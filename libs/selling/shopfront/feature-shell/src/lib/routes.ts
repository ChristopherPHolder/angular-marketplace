import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a shop looks like.
 * Only for people with `selling.shopfront.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/shopfront'),
      permissionGuard('selling.shopfront.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Edit shopfront',
        resolve: { page: pageLayout('selling/shopfront/edit-shopfront') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/shopfront/feature-edit-shopfront'
            )
          ).EditShopfrontPage,
      },
    ],
  },
];
