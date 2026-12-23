import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The people who make and keep things.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/people')],
    children: [
      {
        path: ':id',
        title: 'Person behind it',
        resolve: { page: pageLayout('product/people/person-behind-it') },
        loadComponent: async () =>
          (await import('@marketplace/product/people/feature-person-behind-it'))
            .PersonBehindItPage,
      },
    ],
  },
];
