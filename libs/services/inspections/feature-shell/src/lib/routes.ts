import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Having somebody look at it first.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/inspections')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Book an inspection',
        resolve: {
          page: pageLayout('services/inspections/book-an-inspection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/inspections/feature-book-an-inspection'
            )
          ).BookAnInspectionPage,
      },
      {
        path: 'inspection/:id',
        title: 'Inspection',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/inspections/inspection') },
        loadComponent: async () =>
          (await import('@marketplace/services/inspections/feature-inspection'))
            .InspectionPage,
      },
    ],
  },
];
