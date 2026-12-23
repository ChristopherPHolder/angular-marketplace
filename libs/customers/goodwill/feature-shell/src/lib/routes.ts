import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Making up for what went wrong.
 * Only for people with `customers.goodwill.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/goodwill'),
      permissionGuard('customers.goodwill.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Goodwill',
        resolve: { page: pageLayout('customers/goodwill/goodwill') },
        loadComponent: async () =>
          (await import('@marketplace/customers/goodwill/feature-goodwill'))
            .GoodwillPage,
      },
      {
        path: 'offer-goodwill',
        title: 'Offer goodwill',
        resolve: { page: pageLayout('customers/goodwill/offer-goodwill') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/goodwill/feature-offer-goodwill'
            )
          ).OfferGoodwillPage,
      },
    ],
  },
];
