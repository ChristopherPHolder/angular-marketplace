import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Saying that something is wrong.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/abuse-reports')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Report a listing',
        resolve: {
          page: pageLayout('communication/abuse-reports/report-a-listing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/abuse-reports/feature-report-a-listing'
            )
          ).ReportAListingPage,
      },
      {
        path: 'report-a-person',
        title: 'Report a person',
        resolve: {
          page: pageLayout('communication/abuse-reports/report-a-person'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/abuse-reports/feature-report-a-person'
            )
          ).ReportAPersonPage,
      },
    ],
  },
];
