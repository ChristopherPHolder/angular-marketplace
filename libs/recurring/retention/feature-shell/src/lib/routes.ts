import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Keeping those who want to leave.
 * Only for people with `recurring.retention.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/retention'),
      permissionGuard('recurring.retention.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cancellation requests',
        resolve: {
          page: pageLayout('recurring/retention/cancellation-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/retention/feature-cancellation-requests'
            )
          ).CancellationRequestsPage,
      },
      {
        path: 'cancellation-case/:id',
        title: 'Cancellation case',
        resolve: { page: pageLayout('recurring/retention/cancellation-case') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/retention/feature-cancellation-case'
            )
          ).CancellationCasePage,
      },
      {
        path: 'build-a-save-offer',
        title: 'Build a save offer',
        resolve: { page: pageLayout('recurring/retention/build-a-save-offer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/retention/feature-build-a-save-offer'
            )
          ).BuildASaveOfferPage,
      },
      {
        path: 'retention-results',
        title: 'Retention results',
        resolve: { page: pageLayout('recurring/retention/retention-results') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/retention/feature-retention-results'
            )
          ).RetentionResultsPage,
      },
      {
        path: 'record-why-they-left',
        title: 'Record why they left',
        resolve: {
          page: pageLayout('recurring/retention/record-why-they-left'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/retention/feature-record-why-they-left'
            )
          ).RecordWhyTheyLeftPage,
      },
    ],
  },
];
