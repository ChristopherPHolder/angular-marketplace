import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Getting failed renewal payments through.
 * Only for people with `recurring.dunning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/dunning'),
      permissionGuard('recurring.dunning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Failed renewals',
        resolve: { page: pageLayout('recurring/dunning/failed-renewals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/dunning/feature-failed-renewals'
            )
          ).FailedRenewalsPage,
      },
      {
        path: 'recovery-case/:id',
        title: 'Recovery case',
        resolve: { page: pageLayout('recurring/dunning/recovery-case') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/dunning/feature-recovery-case'))
            .RecoveryCasePage,
      },
      {
        path: 'write-a-dunning-schedule',
        title: 'Write a dunning schedule',
        resolve: {
          page: pageLayout('recurring/dunning/write-a-dunning-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/dunning/feature-write-a-dunning-schedule'
            )
          ).WriteADunningSchedulePage,
      },
      {
        path: 'recovery-rate',
        title: 'Recovery rate',
        resolve: { page: pageLayout('recurring/dunning/recovery-rate') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/dunning/feature-recovery-rate'))
            .RecoveryRatePage,
      },
      {
        path: 'offer-a-payment-pause',
        title: 'Offer a payment pause',
        resolve: {
          page: pageLayout('recurring/dunning/offer-a-payment-pause'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/dunning/feature-offer-a-payment-pause'
            )
          ).OfferAPaymentPausePage,
      },
    ],
  },
];
