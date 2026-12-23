import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Papers to fill in.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/templates'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Document templates',
        resolve: { page: pageLayout('documents/templates/document-templates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/templates/feature-document-templates'
            )
          ).DocumentTemplatesPage,
      },
      {
        path: 'template-editor',
        title: 'Template editor',
        resolve: { page: pageLayout('documents/templates/template-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/templates/feature-template-editor'
            )
          ).TemplateEditorPage,
      },
      {
        path: 'fill-in-a-template',
        title: 'Fill in a template',
        resolve: { page: pageLayout('documents/templates/fill-in-a-template') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/templates/feature-fill-in-a-template'
            )
          ).FillInATemplatePage,
      },
    ],
  },
];
