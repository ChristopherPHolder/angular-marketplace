import { pagesOf } from '@marketplace/core/kinds/feature';

/** Where things go. */
export const routes = pagesOf(
  { domain: 'account/addresses', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'addresses',
      title: 'Addresses',
      load: async () =>
        (await import('@marketplace/account/addresses/feature-addresses'))
          .AddressesPage,
    },
  ],
);
