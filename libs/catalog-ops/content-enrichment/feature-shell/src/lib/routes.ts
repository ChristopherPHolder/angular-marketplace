import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Improving product texts.
 * Only for people with `catalog-ops.content-enrichment.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/content-enrichment'),
      permissionGuard('catalog-ops.content-enrichment.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Enrichment jobs',
        resolve: {
          page: pageLayout('catalog-ops/content-enrichment/enrichment-jobs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/content-enrichment/feature-enrichment-jobs'
            )
          ).EnrichmentJobsPage,
      },
      {
        path: 'enrichment-job/:id',
        title: 'Enrichment job',
        resolve: {
          page: pageLayout('catalog-ops/content-enrichment/enrichment-job'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/content-enrichment/feature-enrichment-job'
            )
          ).EnrichmentJobPage,
      },
      {
        path: 'request-better-content',
        title: 'Request better content',
        resolve: {
          page: pageLayout(
            'catalog-ops/content-enrichment/request-better-content',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/content-enrichment/feature-request-better-content'
            )
          ).RequestBetterContentPage,
      },
      {
        path: 'content-lift',
        title: 'Content lift',
        resolve: {
          page: pageLayout('catalog-ops/content-enrichment/content-lift'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/content-enrichment/feature-content-lift'
            )
          ).ContentLiftPage,
      },
      {
        path: 'review-suggested-text',
        title: 'Review suggested text',
        resolve: {
          page: pageLayout(
            'catalog-ops/content-enrichment/review-suggested-text',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/content-enrichment/feature-review-suggested-text'
            )
          ).ReviewSuggestedTextPage,
      },
    ],
  },
];
