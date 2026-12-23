import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Colours, corners and letters.
 * Only for people with `studio.themes.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.themes.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Theme editor',
        resolve: { page: pageLayout('studio/themes/theme-editor') },
        loadComponent: async () =>
          (await import('@marketplace/studio/themes/feature-theme-editor'))
            .ThemeEditorPage,
      },
      {
        path: 'theme-gallery',
        title: 'Theme gallery',
        resolve: { page: pageLayout('studio/themes/theme-gallery') },
        loadComponent: async () =>
          (await import('@marketplace/studio/themes/feature-theme-gallery'))
            .ThemeGalleryPage,
      },
      {
        path: 'style-guide',
        title: 'Style guide',
        resolve: { page: pageLayout('studio/themes/style-guide') },
        loadComponent: async () =>
          (await import('@marketplace/studio/themes/feature-style-guide'))
            .StyleGuidePage,
      },
    ],
  },
];
