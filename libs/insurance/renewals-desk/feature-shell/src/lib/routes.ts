import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the renewals desk of a page show.
 * Only for people with `insurance.renewals-desk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/renewals-desk'),
      permissionGuard('insurance.renewals-desk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Covers due',
        resolve: { page: pageLayout('insurance/renewals-desk/covers-due') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/renewals-desk/feature-covers-due'
            )
          ).CoversDuePage,
      },
      {
        path: 'renewal-offer/:id',
        title: 'Renewal offer',
        resolve: { page: pageLayout('insurance/renewals-desk/renewal-offer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/renewals-desk/feature-renewal-offer'
            )
          ).RenewalOfferPage,
      },
      {
        path: 'send-a-renewal-offer',
        title: 'Send a renewal offer',
        resolve: {
          page: pageLayout('insurance/renewals-desk/send-a-renewal-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/renewals-desk/feature-send-a-renewal-offer'
            )
          ).SendARenewalOfferPage,
      },
      {
        path: 'renewal-outcomes',
        title: 'Renewal outcomes',
        resolve: {
          page: pageLayout('insurance/renewals-desk/renewal-outcomes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/renewals-desk/feature-renewal-outcomes'
            )
          ).RenewalOutcomesPage,
      },
      {
        path: 'change-renewal-terms',
        title: 'Change renewal terms',
        resolve: {
          page: pageLayout('insurance/renewals-desk/change-renewal-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/renewals-desk/feature-change-renewal-terms'
            )
          ).ChangeRenewalTermsPage,
      },
    ],
  },
];
