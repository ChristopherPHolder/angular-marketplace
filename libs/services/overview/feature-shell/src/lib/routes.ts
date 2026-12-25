import { pagesOf } from '@marketplace/core/kinds/feature';

/** Everything around what you buy. */
export const routes = pagesOf({ domain: 'services/overview' }, [
  {
    page: 'own',
    name: 'my-services',
    title: 'My services',
    signedIn: true,
    load: async () =>
      (await import('@marketplace/services/overview/feature-my-services'))
        .MyServicesPage,
  },
  {
    page: 'own',
    name: 'service-offer',
    title: 'Service offer',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/overview/feature-service-offer'))
        .ServiceOfferPage,
  },
]);
