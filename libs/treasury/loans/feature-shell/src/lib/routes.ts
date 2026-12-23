import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money borrowed and on what terms.
 * Only for people with `treasury.loans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/loans'),
      permissionGuard('treasury.loans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Credit facilities',
        resolve: { page: pageLayout('treasury/loans/credit-facilities') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/loans/feature-credit-facilities'
            )
          ).CreditFacilitiesPage,
      },
      {
        path: 'credit-facility/:id',
        title: 'Credit facility',
        resolve: { page: pageLayout('treasury/loans/credit-facility') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/loans/feature-credit-facility'))
            .CreditFacilityPage,
      },
      {
        path: 'record-a-facility',
        title: 'Record a facility',
        resolve: { page: pageLayout('treasury/loans/record-a-facility') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/loans/feature-record-a-facility'
            )
          ).RecordAFacilityPage,
      },
      {
        path: 'debt-overview',
        title: 'Debt overview',
        resolve: { page: pageLayout('treasury/loans/debt-overview') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/loans/feature-debt-overview'))
            .DebtOverviewPage,
      },
      {
        path: 'draw-on-a-facility',
        title: 'Draw on a facility',
        resolve: { page: pageLayout('treasury/loans/draw-on-a-facility') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/loans/feature-draw-on-a-facility'
            )
          ).DrawOnAFacilityPage,
      },
    ],
  },
];
