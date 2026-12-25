import { pagesOf } from '@marketplace/core/kinds/feature';

/** Who knows what. */
export const routes = pagesOf({ domain: 'account/privacy', isAlwaysOn: true }, [
  {
    page: 'own',
    name: 'data-and-consent',
    title: 'Data and consent',
    load: async () =>
      (await import('@marketplace/account/privacy/feature-data-and-consent'))
        .DataAndConsentPage,
  },
  {
    page: 'own',
    name: 'download-my-data',
    title: 'Download my data',
    load: async () =>
      (await import('@marketplace/account/privacy/feature-download-my-data'))
        .DownloadMyDataPage,
  },
  {
    page: 'own',
    name: 'delete-account',
    title: 'Delete account',
    load: async () =>
      (await import('@marketplace/account/privacy/feature-delete-account'))
        .DeleteAccountPage,
  },
]);
