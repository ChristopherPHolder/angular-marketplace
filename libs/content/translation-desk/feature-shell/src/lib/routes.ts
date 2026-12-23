import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The same text in every language of the market.
 * Only for people with `content.translation-desk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/translation-desk'),
      permissionGuard('content.translation-desk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Content to translate',
        resolve: {
          page: pageLayout('content/translation-desk/content-to-translate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/translation-desk/feature-content-to-translate'
            )
          ).ContentToTranslatePage,
      },
      {
        path: 'translate-side-by-side/:id',
        title: 'Translate side by side',
        resolve: {
          page: pageLayout('content/translation-desk/translate-side-by-side'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/translation-desk/feature-translate-side-by-side'
            )
          ).TranslateSideBySidePage,
      },
      {
        path: 'glossary',
        title: 'Glossary',
        resolve: { page: pageLayout('content/translation-desk/glossary') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/translation-desk/feature-glossary'
            )
          ).GlossaryPage,
      },
    ],
  },
];
