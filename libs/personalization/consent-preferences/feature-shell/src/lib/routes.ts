import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What visitors agreed to.
 * Only for people with `personalization.consent-preferences.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/consent-preferences'),
      permissionGuard('personalization.consent-preferences.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Consent records',
        resolve: {
          page: pageLayout(
            'personalization/consent-preferences/consent-records',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/consent-preferences/feature-consent-records'
            )
          ).ConsentRecordsPage,
      },
      {
        path: 'consent-record/:id',
        title: 'Consent record',
        resolve: {
          page: pageLayout(
            'personalization/consent-preferences/consent-record',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/consent-preferences/feature-consent-record'
            )
          ).ConsentRecordPage,
      },
      {
        path: 'design-a-consent-choice',
        title: 'Design a consent choice',
        resolve: {
          page: pageLayout(
            'personalization/consent-preferences/design-a-consent-choice',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/consent-preferences/feature-design-a-consent-choice'
            )
          ).DesignAConsentChoicePage,
      },
      {
        path: 'consent-rates',
        title: 'Consent rates',
        resolve: {
          page: pageLayout('personalization/consent-preferences/consent-rates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/consent-preferences/feature-consent-rates'
            )
          ).ConsentRatesPage,
      },
      {
        path: 'honor-a-withdrawal',
        title: 'Honor a withdrawal',
        resolve: {
          page: pageLayout(
            'personalization/consent-preferences/honor-a-withdrawal',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/consent-preferences/feature-honor-a-withdrawal'
            )
          ).HonorAWithdrawalPage,
      },
    ],
  },
];
