import { Routes } from '@angular/router';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pages a market builds itself, section by section.
 * Only for people with `content.page-builder.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/page-builder'),
      permissionGuard('content.page-builder.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pages',
        resolve: { page: pageLayout('content/page-builder/content-pages') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/page-builder/feature-content-pages'
            )
          ).ContentPagesPage,
      },
      {
        path: 'page-builder/:id',
        title: 'Page builder',
        resolve: { page: pageLayout('content/page-builder/page-builder') },
        canDeactivate: [unsavedGuard],
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/page-builder/feature-page-builder'
            )
          ).PageBuilderPage,
      },
      {
        path: 'page-preview/:id',
        title: 'Preview',
        resolve: { page: pageLayout('content/page-builder/page-preview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/page-builder/feature-page-preview'
            )
          ).PagePreviewPage,
      },
    ],
  },
];
