import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the peak readiness of a page show.
 * Only for people with `fulfilment.peak-readiness.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/peak-readiness'),
      permissionGuard('fulfilment.peak-readiness.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Peak plans',
        resolve: { page: pageLayout('fulfilment/peak-readiness/peak-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/peak-readiness/feature-peak-plans'
            )
          ).PeakPlansPage,
      },
      {
        path: 'peak-plan/:id',
        title: 'Peak plan',
        resolve: { page: pageLayout('fulfilment/peak-readiness/peak-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/peak-readiness/feature-peak-plan'
            )
          ).PeakPlanPage,
      },
      {
        path: 'draft-a-peak-plan',
        title: 'Draft a peak plan',
        resolve: {
          page: pageLayout('fulfilment/peak-readiness/draft-a-peak-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/peak-readiness/feature-draft-a-peak-plan'
            )
          ).DraftAPeakPlanPage,
      },
      {
        path: 'peak-readiness',
        title: 'Peak readiness',
        resolve: {
          page: pageLayout('fulfilment/peak-readiness/peak-readiness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/peak-readiness/feature-peak-readiness'
            )
          ).PeakReadinessPage,
      },
      {
        path: 'book-extra-capacity',
        title: 'Book extra capacity',
        resolve: {
          page: pageLayout('fulfilment/peak-readiness/book-extra-capacity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/peak-readiness/feature-book-extra-capacity'
            )
          ).BookExtraCapacityPage,
      },
    ],
  },
];
