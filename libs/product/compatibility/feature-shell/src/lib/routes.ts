import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What somebody owns, to compare listings with.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/compatibility')],
    children: [
      {
        path: '',
        title: 'My things',
        resolve: { page: pageLayout('product/compatibility/my-things') },
        loadComponent: async () =>
          (await import('@marketplace/product/compatibility/feature-my-things'))
            .MyThingsPage,
      },
      {
        path: 'add-a-thing',
        title: 'Tell us what you have',
        resolve: { page: pageLayout('product/compatibility/add-a-thing') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/compatibility/feature-add-a-thing'
            )
          ).AddAThingPage,
      },
    ],
  },
];
