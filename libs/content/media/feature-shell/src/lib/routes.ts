import { Routes } from '@angular/router';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The pictures and films of a market.
 * Only for people with `content.media.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/media'),
      permissionGuard('content.media.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Files',
        resolve: { page: pageLayout('content/media/media') },
        loadComponent: async () =>
          (await import('@marketplace/content/media/feature-media')).MediaPage,
      },
      {
        path: 'media-details/:id',
        title: 'File',
        resolve: { page: pageLayout('content/media/media-details') },
        canDeactivate: [unsavedGuard],
        loadComponent: async () =>
          (await import('@marketplace/content/media/feature-media-details'))
            .MediaDetailsPage,
      },
      {
        path: 'picture-editor/:id',
        title: 'Picture editor',
        resolve: { page: pageLayout('content/media/picture-editor') },
        canDeactivate: [unsavedGuard],
        loadComponent: async () =>
          (await import('@marketplace/content/media/feature-picture-editor'))
            .PictureEditorPage,
      },
      {
        path: 'video-trimmer/:id',
        title: 'Cut a film',
        resolve: { page: pageLayout('content/media/video-trimmer') },
        canDeactivate: [unsavedGuard],
        loadComponent: async () =>
          (await import('@marketplace/content/media/feature-video-trimmer'))
            .VideoTrimmerPage,
      },
    ],
  },
];
