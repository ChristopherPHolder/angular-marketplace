import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Catalog and content: the records of the market.
 * Only for people with `records.catalog.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'catalog',
  entries: [
    {
      kind: 'category',
      path: 'categories',
      page: 'category-record',
      label: 'Category',
      labelMany: 'Categories',
    },
    {
      kind: 'listing',
      path: 'listings',
      page: 'listing-record',
      label: 'Listing',
      labelMany: 'Listings',
    },
    {
      kind: 'collection',
      path: 'collections',
      page: 'collection-record',
      label: 'Collection',
      labelMany: 'Collections',
    },
    {
      kind: 'media-asset',
      path: 'media-assets',
      page: 'media-asset-record',
      label: 'File',
      labelMany: 'Files',
    },
    {
      kind: 'guide',
      path: 'guides',
      page: 'guide-record',
      label: 'Guide',
      labelMany: 'Guides',
    },
    {
      kind: 'article',
      path: 'articles',
      page: 'article-record',
      label: 'Article',
      labelMany: 'Articles',
    },
    {
      kind: 'review',
      path: 'reviews',
      page: 'review-record',
      label: 'Review',
      labelMany: 'Reviews',
    },
    {
      kind: 'question',
      path: 'questions',
      page: 'question-record',
      label: 'Question',
      labelMany: 'Questions',
    },
    {
      kind: 'catalog',
      path: 'catalogs',
      page: 'catalog-record',
      label: 'Catalog',
      labelMany: 'Catalogs',
    },
  ],
});
