import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Catalog and content: the records of the market.
 * Only for people with `records.catalog.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.catalog.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'categories' },
      {
        path: 'categories',
        title: 'Categories',
        resolve: { page: pageLayout('records/catalog/categories') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-categories'))
            .CategoriesPage,
      },
      {
        path: 'categories/:id',
        title: 'Category',
        resolve: { page: pageLayout('records/catalog/category-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-category-record'))
            .CategoryRecordPage,
      },
      {
        path: 'listings',
        title: 'Listings',
        resolve: { page: pageLayout('records/catalog/listings') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-listings'))
            .ListingsPage,
      },
      {
        path: 'listings/:id',
        title: 'Listing',
        resolve: { page: pageLayout('records/catalog/listing-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-listing-record'))
            .ListingRecordPage,
      },
      {
        path: 'collections',
        title: 'Collections',
        resolve: { page: pageLayout('records/catalog/collections') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-collections'))
            .CollectionsPage,
      },
      {
        path: 'collections/:id',
        title: 'Collection',
        resolve: { page: pageLayout('records/catalog/collection-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/catalog/feature-collection-record'
            )
          ).CollectionRecordPage,
      },
      {
        path: 'media-assets',
        title: 'Files',
        resolve: { page: pageLayout('records/catalog/media-assets') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-media-assets'))
            .MediaAssetsPage,
      },
      {
        path: 'media-assets/:id',
        title: 'File',
        resolve: { page: pageLayout('records/catalog/media-asset-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/catalog/feature-media-asset-record'
            )
          ).MediaAssetRecordPage,
      },
      {
        path: 'guides',
        title: 'Guides',
        resolve: { page: pageLayout('records/catalog/guides') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-guides'))
            .GuidesPage,
      },
      {
        path: 'guides/:id',
        title: 'Guide',
        resolve: { page: pageLayout('records/catalog/guide-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-guide-record'))
            .GuideRecordPage,
      },
      {
        path: 'articles',
        title: 'Articles',
        resolve: { page: pageLayout('records/catalog/articles') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-articles'))
            .ArticlesPage,
      },
      {
        path: 'articles/:id',
        title: 'Article',
        resolve: { page: pageLayout('records/catalog/article-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-article-record'))
            .ArticleRecordPage,
      },
      {
        path: 'reviews',
        title: 'Reviews',
        resolve: { page: pageLayout('records/catalog/reviews') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-reviews'))
            .ReviewsPage,
      },
      {
        path: 'reviews/:id',
        title: 'Review',
        resolve: { page: pageLayout('records/catalog/review-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-review-record'))
            .ReviewRecordPage,
      },
      {
        path: 'questions',
        title: 'Questions',
        resolve: { page: pageLayout('records/catalog/questions') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-questions'))
            .QuestionsPage,
      },
      {
        path: 'questions/:id',
        title: 'Question',
        resolve: { page: pageLayout('records/catalog/question-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-question-record'))
            .QuestionRecordPage,
      },
      {
        path: 'catalogs',
        title: 'Catalogs',
        resolve: { page: pageLayout('records/catalog/catalogs') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-catalogs'))
            .CatalogsPage,
      },
      {
        path: 'catalogs/:id',
        title: 'Catalog',
        resolve: { page: pageLayout('records/catalog/catalog-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/catalog/feature-catalog-record'))
            .CatalogRecordPage,
      },
    ],
  },
];
