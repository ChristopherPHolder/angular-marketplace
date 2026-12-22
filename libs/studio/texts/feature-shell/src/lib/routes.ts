import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every word of the interface.
 * Only for people with `studio.texts.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.texts.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Texts',
        resolve: { page: pageLayout('studio/texts/texts') },
        loadComponent: async () =>
          (await import('@marketplace/studio/texts/feature-texts')).TextsPage,
      },
      {
        path: 'translations',
        title: 'Translations',
        resolve: { page: pageLayout('studio/texts/translations') },
        loadComponent: async () =>
          (await import('@marketplace/studio/texts/feature-translations'))
            .TranslationsPage,
      },
    ],
  },
];
