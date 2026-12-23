import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Seeing something before it is there.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/previews')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Try it in your room',
        resolve: { page: pageLayout('product/previews/try-it-in-your-room') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/previews/feature-try-it-in-your-room'
            )
          ).TryItInYourRoomPage,
      },
    ],
  },
];
