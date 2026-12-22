import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What might suit somebody, from what they looked at.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/recommendations')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Picked for you',
        canMatch: [signedInGuard],
        resolve: {
          page: pageLayout('discovery/recommendations/picked-for-you'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/discovery/recommendations/feature-picked-for-you'
            )
          ).PickedForYouPage,
      },
    ],
  },
];
