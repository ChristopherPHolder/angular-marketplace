import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pictures that sell, and the looks built from them.
 * Only for people with `merchandising.visual.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/visual'),
      permissionGuard('merchandising.visual.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Lookbooks',
        resolve: { page: pageLayout('merchandising/visual/lookbooks') },
        loadComponent: async () =>
          (await import('@marketplace/merchandising/visual/feature-lookbooks'))
            .LookbooksPage,
      },
      {
        path: 'lookbook/:id',
        title: 'Lookbook',
        resolve: { page: pageLayout('merchandising/visual/lookbook') },
        loadComponent: async () =>
          (await import('@marketplace/merchandising/visual/feature-lookbook'))
            .LookbookPage,
      },
      {
        path: 'compose-a-lookbook',
        title: 'Compose a lookbook',
        resolve: {
          page: pageLayout('merchandising/visual/compose-a-lookbook'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/visual/feature-compose-a-lookbook'
            )
          ).ComposeALookbookPage,
      },
      {
        path: 'image-engagement',
        title: 'Image engagement',
        resolve: { page: pageLayout('merchandising/visual/image-engagement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/visual/feature-image-engagement'
            )
          ).ImageEngagementPage,
      },
      {
        path: 'tag-shoppable-spots',
        title: 'Tag shoppable spots',
        resolve: {
          page: pageLayout('merchandising/visual/tag-shoppable-spots'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/visual/feature-tag-shoppable-spots'
            )
          ).TagShoppableSpotsPage,
      },
    ],
  },
];
