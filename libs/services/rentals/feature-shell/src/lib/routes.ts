import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Borrowing for money.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/rentals')],
    children: [
      {
        path: ':id',
        title: 'Rental handover',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/rentals/rental-handover') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/rentals/feature-rental-handover'
            )
          ).RentalHandoverPage,
      },
    ],
  },
];
