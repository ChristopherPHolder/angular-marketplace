import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What goes where on a page.
 * Only for people with `studio.layouts.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.layouts.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pages',
        resolve: { page: pageLayout('studio/layouts/pages') },
        loadComponent: async () =>
          (await import('@marketplace/studio/layouts/feature-pages')).PagesPage,
      },
      {
        path: 'layout-editor',
        title: 'Layout editor',
        resolve: { page: pageLayout('studio/layouts/layout-editor') },
        loadComponent: async () =>
          (await import('@marketplace/studio/layouts/feature-layout-editor'))
            .LayoutEditorPage,
      },
      {
        path: 'layout-history',
        title: 'Layout history',
        resolve: { page: pageLayout('studio/layouts/layout-history') },
        loadComponent: async () =>
          (await import('@marketplace/studio/layouts/feature-layout-history'))
            .LayoutHistoryPage,
      },
      {
        path: 'choose-a-frame',
        title: 'Choose a frame',
        resolve: { page: pageLayout('studio/layouts/choose-a-frame') },
        loadComponent: async () =>
          (await import('@marketplace/studio/layouts/feature-choose-a-frame'))
            .ChooseAFramePage,
      },
      {
        path: 'choose-a-page-template',
        title: 'Choose a page template',
        resolve: { page: pageLayout('studio/layouts/choose-a-page-template') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/layouts/feature-choose-a-page-template'
            )
          ).ChooseAPageTemplatePage,
      },
    ],
  },
];
