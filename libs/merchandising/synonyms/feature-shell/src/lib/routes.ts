import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Words that mean the same, so no search comes back empty.
 * Only for people with `merchandising.synonyms.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/synonyms'),
      permissionGuard('merchandising.synonyms.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Synonym groups',
        resolve: { page: pageLayout('merchandising/synonyms/synonym-groups') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/synonyms/feature-synonym-groups'
            )
          ).SynonymGroupsPage,
      },
      {
        path: 'synonym-group/:id',
        title: 'Synonym group',
        resolve: { page: pageLayout('merchandising/synonyms/synonym-group') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/synonyms/feature-synonym-group'
            )
          ).SynonymGroupPage,
      },
      {
        path: 'add-synonyms',
        title: 'Add synonyms',
        resolve: { page: pageLayout('merchandising/synonyms/add-synonyms') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/synonyms/feature-add-synonyms'
            )
          ).AddSynonymsPage,
      },
      {
        path: 'zero-result-searches',
        title: 'Zero result searches',
        resolve: {
          page: pageLayout('merchandising/synonyms/zero-result-searches'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/synonyms/feature-zero-result-searches'
            )
          ).ZeroResultSearchesPage,
      },
      {
        path: 'redirect-a-search-term',
        title: 'Redirect a search term',
        resolve: {
          page: pageLayout('merchandising/synonyms/redirect-a-search-term'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/synonyms/feature-redirect-a-search-term'
            )
          ).RedirectASearchTermPage,
      },
    ],
  },
];
