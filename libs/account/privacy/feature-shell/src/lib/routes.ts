import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';

/**
 * Who knows what.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Data and consent',
    resolve: { page: pageLayout('account/privacy/data-and-consent') },
    loadComponent: async () =>
      (await import('@marketplace/account/privacy/feature-data-and-consent'))
        .DataAndConsentPage,
  },
  {
    path: 'download-my-data',
    title: 'Download my data',
    resolve: { page: pageLayout('account/privacy/download-my-data') },
    loadComponent: async () =>
      (await import('@marketplace/account/privacy/feature-download-my-data'))
        .DownloadMyDataPage,
  },
  {
    path: 'delete-account',
    title: 'Delete account',
    resolve: { page: pageLayout('account/privacy/delete-account') },
    loadComponent: async () =>
      (await import('@marketplace/account/privacy/feature-delete-account'))
        .DeleteAccountPage,
  },
];
