import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The moment something changes hands.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/handovers'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Handovers today',
        resolve: { page: pageLayout('rentals/handovers/handovers-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/handovers/feature-handovers-today'
            )
          ).HandoversTodayPage,
      },
      {
        path: 'handover-record/:id',
        title: 'Handover record',
        resolve: { page: pageLayout('rentals/handovers/handover-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/handovers/feature-handover-record'
            )
          ).HandoverRecordPage,
      },
      {
        path: 'record-a-handover',
        title: 'Record a handover',
        resolve: { page: pageLayout('rentals/handovers/record-a-handover') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/handovers/feature-record-a-handover'
            )
          ).RecordAHandoverPage,
      },
      {
        path: 'handover-punctuality',
        title: 'Handover punctuality',
        resolve: { page: pageLayout('rentals/handovers/handover-punctuality') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/handovers/feature-handover-punctuality'
            )
          ).HandoverPunctualityPage,
      },
      {
        path: 'report-missing-parts',
        title: 'Report missing parts',
        resolve: { page: pageLayout('rentals/handovers/report-missing-parts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/handovers/feature-report-missing-parts'
            )
          ).ReportMissingPartsPage,
      },
    ],
  },
];
