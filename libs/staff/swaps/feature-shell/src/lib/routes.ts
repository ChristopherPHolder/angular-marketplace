import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trading shifts with each other.
 * Only for people with `staff.swaps.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('staff/swaps'), permissionGuard('staff.swaps.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shifts to swap',
        resolve: { page: pageLayout('staff/swaps/shifts-to-swap') },
        loadComponent: async () =>
          (await import('@marketplace/staff/swaps/feature-shifts-to-swap'))
            .ShiftsToSwapPage,
      },
      {
        path: 'offer-a-shift',
        title: 'Offer a shift',
        resolve: { page: pageLayout('staff/swaps/offer-a-shift') },
        loadComponent: async () =>
          (await import('@marketplace/staff/swaps/feature-offer-a-shift'))
            .OfferAShiftPage,
      },
    ],
  },
];
