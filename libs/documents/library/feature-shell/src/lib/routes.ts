import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Every paper in one place.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/library'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Documents',
        resolve: { page: pageLayout('documents/library/documents') },
        loadComponent: async () =>
          (await import('@marketplace/documents/library/feature-documents'))
            .DocumentsPage,
      },
      {
        path: 'document-viewer/:id',
        title: 'Document viewer',
        resolve: { page: pageLayout('documents/library/document-viewer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/library/feature-document-viewer'
            )
          ).DocumentViewerPage,
      },
      {
        path: 'compare-documents',
        title: 'Compare documents',
        resolve: { page: pageLayout('documents/library/compare-documents') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/library/feature-compare-documents'
            )
          ).CompareDocumentsPage,
      },
    ],
  },
];
