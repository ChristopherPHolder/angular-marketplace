import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Goods coming back, and the decisions they wait for.
 * Only for people with `returns-center.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/home'),
      permissionGuard('returns-center.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Return requests',
        resolve: { page: pageLayout('returns-center/home/return-requests') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/home/feature-return-requests'
            )
          ).ReturnRequestsPage,
      },
      {
        path: 'return-request/:id',
        title: 'Return request',
        resolve: { page: pageLayout('returns-center/home/return-request') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/home/feature-return-request'
            )
          ).ReturnRequestPage,
      },
      {
        path: 'open-a-return-for-a-customer',
        title: 'Open a return for a customer',
        resolve: {
          page: pageLayout('returns-center/home/open-a-return-for-a-customer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/home/feature-open-a-return-for-a-customer'
            )
          ).OpenAReturnForACustomerPage,
      },
      {
        path: 'returns-overview',
        title: 'Returns overview',
        resolve: { page: pageLayout('returns-center/home/returns-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/home/feature-returns-overview'
            )
          ).ReturnsOverviewPage,
      },
      {
        path: 'decide-returns-in-bulk',
        title: 'Decide returns in bulk',
        resolve: {
          page: pageLayout('returns-center/home/decide-returns-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/home/feature-decide-returns-in-bulk'
            )
          ).DecideReturnsInBulkPage,
      },
    ],
  },
];
