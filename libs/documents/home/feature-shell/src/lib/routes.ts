import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Papers that matter, and what waits for you.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Documents home',
        resolve: { page: pageLayout('documents/home/documents-home') },
        loadComponent: async () =>
          (await import('@marketplace/documents/home/feature-documents-home'))
            .DocumentsHomePage,
      },
    ],
  },
];
