import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Time off without unhappy buyers.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/holidays'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Closures',
        resolve: { page: pageLayout('seller-success/holidays/closures') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/holidays/feature-closures'
            )
          ).ClosuresPage,
      },
      {
        path: 'closure/:id',
        title: 'Closure',
        resolve: { page: pageLayout('seller-success/holidays/closure') },
        loadComponent: async () =>
          (await import('@marketplace/seller-success/holidays/feature-closure'))
            .ClosurePage,
      },
      {
        path: 'plan-a-closure',
        title: 'Plan a closure',
        resolve: { page: pageLayout('seller-success/holidays/plan-a-closure') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/holidays/feature-plan-a-closure'
            )
          ).PlanAClosurePage,
      },
      {
        path: 'selling-calendar',
        title: 'Selling calendar',
        resolve: {
          page: pageLayout('seller-success/holidays/selling-calendar'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/holidays/feature-selling-calendar'
            )
          ).SellingCalendarPage,
      },
      {
        path: 'set-an-away-message',
        title: 'Set an away message',
        resolve: {
          page: pageLayout('seller-success/holidays/set-an-away-message'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/holidays/feature-set-an-away-message'
            )
          ).SetAnAwayMessagePage,
      },
    ],
  },
];
