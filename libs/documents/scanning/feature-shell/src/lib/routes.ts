import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Turning paper into files.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/scanning'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Scan papers',
        resolve: { page: pageLayout('documents/scanning/scan-papers') },
        loadComponent: async () =>
          (await import('@marketplace/documents/scanning/feature-scan-papers'))
            .ScanPapersPage,
      },
      {
        path: 'sort-papers',
        title: 'Sort papers',
        resolve: { page: pageLayout('documents/scanning/sort-papers') },
        loadComponent: async () =>
          (await import('@marketplace/documents/scanning/feature-sort-papers'))
            .SortPapersPage,
      },
    ],
  },
];
