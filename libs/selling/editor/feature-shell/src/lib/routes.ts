import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Writing listings.
 * Only for people with `selling.editor.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/editor'),
      permissionGuard('selling.editor.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Create a listing',
        resolve: { page: pageLayout('selling/editor/create-a-listing') },
        loadComponent: async () =>
          (await import('@marketplace/selling/editor/feature-create-a-listing'))
            .CreateAListingPage,
      },
      {
        path: 'edit-a-listing/:id',
        title: 'Edit a listing',
        resolve: { page: pageLayout('selling/editor/edit-a-listing') },
        loadComponent: async () =>
          (await import('@marketplace/selling/editor/feature-edit-a-listing'))
            .EditAListingPage,
      },
      {
        path: 'drafts',
        title: 'Drafts',
        resolve: { page: pageLayout('selling/editor/drafts') },
        loadComponent: async () =>
          (await import('@marketplace/selling/editor/feature-drafts'))
            .DraftsPage,
      },
      {
        path: 'import-listings',
        title: 'Import listings',
        resolve: { page: pageLayout('selling/editor/import-listings') },
        loadComponent: async () =>
          (await import('@marketplace/selling/editor/feature-import-listings'))
            .ImportListingsPage,
      },
    ],
  },
];
