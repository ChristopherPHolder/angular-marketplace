import { pagesOf } from '@marketplace/core/kinds/feature';

/** Getting something large home. */
export const routes = pagesOf({ domain: 'services/transport' }, [
  {
    page: 'own',
    name: 'transport-quote',
    title: 'Transport quote',
    load: async () =>
      (await import('@marketplace/services/transport/feature-transport-quote'))
        .TransportQuotePage,
  },
  {
    page: 'own',
    name: 'my-transport',
    title: 'My transport',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/transport/feature-my-transport'))
        .MyTransportPage,
  },
]);
