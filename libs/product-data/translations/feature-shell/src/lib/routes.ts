import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Items in other languages.
 * Only for people with `product-data.translations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/translations'),
      permissionGuard('product-data.translations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to translate',
        resolve: {
          page: pageLayout('product-data/translations/items-to-translate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/translations/feature-items-to-translate'
            )
          ).ItemsToTranslatePage,
      },
      {
        path: 'translate-an-item',
        title: 'Translate an item',
        resolve: {
          page: pageLayout('product-data/translations/translate-an-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/translations/feature-translate-an-item'
            )
          ).TranslateAnItemPage,
      },
    ],
  },
];
