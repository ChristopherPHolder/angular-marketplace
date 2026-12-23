import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Learning to sell, buy and run a business here.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Learning home',
        resolve: { page: pageLayout('learning/home/learning-home') },
        loadComponent: async () =>
          (await import('@marketplace/learning/home/feature-learning-home'))
            .LearningHomePage,
      },
    ],
  },
];
