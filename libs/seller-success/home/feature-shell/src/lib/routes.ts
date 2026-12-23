import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What a seller should do to do well.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller tasks',
        resolve: { page: pageLayout('seller-success/home/seller-tasks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/home/feature-seller-tasks'
            )
          ).SellerTasksPage,
      },
      {
        path: 'seller-task/:id',
        title: 'Seller task',
        resolve: { page: pageLayout('seller-success/home/seller-task') },
        loadComponent: async () =>
          (await import('@marketplace/seller-success/home/feature-seller-task'))
            .SellerTaskPage,
      },
      {
        path: 'ask-for-help-with-a-task',
        title: 'Ask for help with a task',
        resolve: {
          page: pageLayout('seller-success/home/ask-for-help-with-a-task'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/home/feature-ask-for-help-with-a-task'
            )
          ).AskForHelpWithATaskPage,
      },
      {
        path: 'seller-today',
        title: 'Seller today',
        resolve: { page: pageLayout('seller-success/home/seller-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/home/feature-seller-today'
            )
          ).SellerTodayPage,
      },
      {
        path: 'set-selling-goals',
        title: 'Set selling goals',
        resolve: { page: pageLayout('seller-success/home/set-selling-goals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/home/feature-set-selling-goals'
            )
          ).SetSellingGoalsPage,
      },
    ],
  },
];
