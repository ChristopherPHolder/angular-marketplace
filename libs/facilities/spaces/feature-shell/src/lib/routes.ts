import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rooms people can book and use.
 * Only for people with `facilities.spaces.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/spaces'),
      permissionGuard('facilities.spaces.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rooms and spaces',
        resolve: { page: pageLayout('facilities/spaces/rooms-and-spaces') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spaces/feature-rooms-and-spaces'
            )
          ).RoomsAndSpacesPage,
      },
      {
        path: 'space/:id',
        title: 'Space',
        resolve: { page: pageLayout('facilities/spaces/space') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/spaces/feature-space'))
            .SpacePage,
      },
      {
        path: 'book-a-room',
        title: 'Book a room',
        resolve: { page: pageLayout('facilities/spaces/book-a-room') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/spaces/feature-book-a-room'))
            .BookARoomPage,
      },
      {
        path: 'space-usage',
        title: 'Space usage',
        resolve: { page: pageLayout('facilities/spaces/space-usage') },
        loadComponent: async () =>
          (await import('@marketplace/facilities/spaces/feature-space-usage'))
            .SpaceUsagePage,
      },
      {
        path: 'report-a-space-problem',
        title: 'Report a space problem',
        resolve: {
          page: pageLayout('facilities/spaces/report-a-space-problem'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/spaces/feature-report-a-space-problem'
            )
          ).ReportASpaceProblemPage,
      },
    ],
  },
];
