import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What others did with the market.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/customers-stories')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customer stories',
        resolve: {
          page: pageLayout('company-site/customers-stories/customer-stories'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/customers-stories/feature-customer-stories'
            )
          ).CustomerStoriesPage,
      },
      {
        path: 'customer-story/:id',
        title: 'Customer story',
        resolve: {
          page: pageLayout('company-site/customers-stories/customer-story'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/customers-stories/feature-customer-story'
            )
          ).CustomerStoryPage,
      },
    ],
  },
];
