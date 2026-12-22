import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Seeing it before buying it.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('listing/viewings')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Book a viewing',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('listing/viewings/book-a-viewing') },
        loadComponent: async () =>
          (await import('@marketplace/listing/viewings/feature-book-a-viewing'))
            .BookAViewingPage,
      },
      {
        path: 'viewing/:id',
        title: 'Viewing',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('listing/viewings/viewing') },
        loadComponent: async () =>
          (await import('@marketplace/listing/viewings/feature-viewing'))
            .ViewingPage,
      },
    ],
  },
];
