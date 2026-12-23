import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the translations of a page show.
 * Only for people with `cross-border.translations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/translations'),
      permissionGuard('cross-border.translations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Listing translations',
        resolve: {
          page: pageLayout('cross-border/translations/listing-translations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/translations/feature-listing-translations'
            )
          ).ListingTranslationsPage,
      },
      {
        path: 'listing-translation/:id',
        title: 'Listing translation',
        resolve: {
          page: pageLayout('cross-border/translations/listing-translation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/translations/feature-listing-translation'
            )
          ).ListingTranslationPage,
      },
      {
        path: 'order-a-translation',
        title: 'Order a translation',
        resolve: {
          page: pageLayout('cross-border/translations/order-a-translation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/translations/feature-order-a-translation'
            )
          ).OrderATranslationPage,
      },
      {
        path: 'language-coverage',
        title: 'Language coverage',
        resolve: {
          page: pageLayout('cross-border/translations/language-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/translations/feature-language-coverage'
            )
          ).LanguageCoveragePage,
      },
      {
        path: 'edit-a-glossary-term',
        title: 'Edit a glossary term',
        resolve: {
          page: pageLayout('cross-border/translations/edit-a-glossary-term'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/translations/feature-edit-a-glossary-term'
            )
          ).EditAGlossaryTermPage,
      },
    ],
  },
];
