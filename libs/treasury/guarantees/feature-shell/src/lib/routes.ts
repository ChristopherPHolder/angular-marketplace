import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Promises a bank makes on our behalf.
 * Only for people with `treasury.guarantees.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/guarantees'),
      permissionGuard('treasury.guarantees.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bank guarantees',
        resolve: { page: pageLayout('treasury/guarantees/bank-guarantees') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/guarantees/feature-bank-guarantees'
            )
          ).BankGuaranteesPage,
      },
      {
        path: 'bank-guarantee/:id',
        title: 'Bank guarantee',
        resolve: { page: pageLayout('treasury/guarantees/bank-guarantee') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/guarantees/feature-bank-guarantee'
            )
          ).BankGuaranteePage,
      },
      {
        path: 'request-a-guarantee',
        title: 'Request a guarantee',
        resolve: {
          page: pageLayout('treasury/guarantees/request-a-guarantee'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/guarantees/feature-request-a-guarantee'
            )
          ).RequestAGuaranteePage,
      },
      {
        path: 'guarantee-exposure',
        title: 'Guarantee exposure',
        resolve: { page: pageLayout('treasury/guarantees/guarantee-exposure') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/guarantees/feature-guarantee-exposure'
            )
          ).GuaranteeExposurePage,
      },
      {
        path: 'release-a-guarantee',
        title: 'Release a guarantee',
        resolve: {
          page: pageLayout('treasury/guarantees/release-a-guarantee'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/guarantees/feature-release-a-guarantee'
            )
          ).ReleaseAGuaranteePage,
      },
    ],
  },
];
