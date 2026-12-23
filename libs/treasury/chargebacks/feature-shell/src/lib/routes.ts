import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Card payments taken back.
 * Only for people with `treasury.chargebacks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/chargebacks'),
      permissionGuard('treasury.chargebacks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Chargebacks',
        resolve: { page: pageLayout('treasury/chargebacks/chargebacks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/chargebacks/feature-chargebacks'
            )
          ).ChargebacksPage,
      },
      {
        path: 'chargeback-file/:id',
        title: 'Chargeback file',
        resolve: { page: pageLayout('treasury/chargebacks/chargeback-file') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/chargebacks/feature-chargeback-file'
            )
          ).ChargebackFilePage,
      },
      {
        path: 'answer-a-chargeback',
        title: 'Answer a chargeback',
        resolve: {
          page: pageLayout('treasury/chargebacks/answer-a-chargeback'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/chargebacks/feature-answer-a-chargeback'
            )
          ).AnswerAChargebackPage,
      },
      {
        path: 'chargeback-ratio',
        title: 'Chargeback ratio',
        resolve: { page: pageLayout('treasury/chargebacks/chargeback-ratio') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/chargebacks/feature-chargeback-ratio'
            )
          ).ChargebackRatioPage,
      },
      {
        path: 'add-evidence',
        title: 'Add evidence',
        resolve: { page: pageLayout('treasury/chargebacks/add-evidence') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/chargebacks/feature-add-evidence'
            )
          ).AddEvidencePage,
      },
    ],
  },
];
