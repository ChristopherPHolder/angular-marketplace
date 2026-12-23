import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Sharing many papers with a few people, carefully.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/data-rooms'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Data rooms',
        resolve: { page: pageLayout('documents/data-rooms/data-rooms') },
        loadComponent: async () =>
          (await import('@marketplace/documents/data-rooms/feature-data-rooms'))
            .DataRoomsPage,
      },
      {
        path: 'data-room/:id',
        title: 'Data room',
        resolve: { page: pageLayout('documents/data-rooms/data-room') },
        loadComponent: async () =>
          (await import('@marketplace/documents/data-rooms/feature-data-room'))
            .DataRoomPage,
      },
      {
        path: 'set-up-a-data-room',
        title: 'Set up a data room',
        resolve: {
          page: pageLayout('documents/data-rooms/set-up-a-data-room'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/data-rooms/feature-set-up-a-data-room'
            )
          ).SetUpADataRoomPage,
      },
    ],
  },
];
