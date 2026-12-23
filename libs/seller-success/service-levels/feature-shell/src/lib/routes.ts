import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Shipping and answering on time.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/service-levels'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Late orders report',
        resolve: {
          page: pageLayout('seller-success/service-levels/late-orders-report'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/service-levels/feature-late-orders-report'
            )
          ).LateOrdersReportPage,
      },
      {
        path: 'order-breach/:id',
        title: 'Order breach',
        resolve: {
          page: pageLayout('seller-success/service-levels/order-breach'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/service-levels/feature-order-breach'
            )
          ).OrderBreachPage,
      },
      {
        path: 'explain-a-late-order',
        title: 'Explain a late order',
        resolve: {
          page: pageLayout(
            'seller-success/service-levels/explain-a-late-order',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/service-levels/feature-explain-a-late-order'
            )
          ).ExplainALateOrderPage,
      },
      {
        path: 'service-levels',
        title: 'Service levels',
        resolve: {
          page: pageLayout('seller-success/service-levels/service-levels'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/service-levels/feature-service-levels'
            )
          ).ServiceLevelsPage,
      },
      {
        path: 'set-handling-times',
        title: 'Set handling times',
        resolve: {
          page: pageLayout('seller-success/service-levels/set-handling-times'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/service-levels/feature-set-handling-times'
            )
          ).SetHandlingTimesPage,
      },
    ],
  },
];
