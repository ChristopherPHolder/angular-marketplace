import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What kinds of content there are, and what each asks for.
 * Only for people with `content.content-types.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/content-types'),
      permissionGuard('content.content-types.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Content types',
        resolve: { page: pageLayout('content/content-types/content-types') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/content-types/feature-content-types'
            )
          ).ContentTypesPage,
      },
      {
        path: 'content-type-editor/:id',
        title: 'Content type editor',
        resolve: {
          page: pageLayout('content/content-types/content-type-editor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/content-types/feature-content-type-editor'
            )
          ).ContentTypeEditorPage,
      },
    ],
  },
];
