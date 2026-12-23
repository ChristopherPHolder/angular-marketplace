import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What an ad looks like.
 * Only for people with `advertising.creatives.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('advertising/creatives'),
      permissionGuard('advertising.creatives.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Creative editor',
        resolve: { page: pageLayout('advertising/creatives/creative-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/advertising/creatives/feature-creative-editor'
            )
          ).CreativeEditorPage,
      },
    ],
  },
];
