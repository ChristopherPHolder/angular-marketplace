import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Buying for a company, from the wish to the order.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My buying',
        resolve: { page: pageLayout('procurement/home/my-buying') },
        loadComponent: async () =>
          (await import('@marketplace/procurement/home/feature-my-buying'))
            .MyBuyingPage,
      },
      {
        path: 'buying-task/:id',
        title: 'Buying task',
        resolve: { page: pageLayout('procurement/home/buying-task') },
        loadComponent: async () =>
          (await import('@marketplace/procurement/home/feature-buying-task'))
            .BuyingTaskPage,
      },
      {
        path: 'start-a-purchase',
        title: 'Start a purchase',
        resolve: { page: pageLayout('procurement/home/start-a-purchase') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/home/feature-start-a-purchase'
            )
          ).StartAPurchasePage,
      },
      {
        path: 'buying-today',
        title: 'Buying today',
        resolve: { page: pageLayout('procurement/home/buying-today') },
        loadComponent: async () =>
          (await import('@marketplace/procurement/home/feature-buying-today'))
            .BuyingTodayPage,
      },
      {
        path: 'hand-over-my-tasks',
        title: 'Hand over my tasks',
        resolve: { page: pageLayout('procurement/home/hand-over-my-tasks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/home/feature-hand-over-my-tasks'
            )
          ).HandOverMyTasksPage,
      },
    ],
  },
];
