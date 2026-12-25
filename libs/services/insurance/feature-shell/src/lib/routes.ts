import { pagesOf } from '@marketplace/core/kinds/feature';

/** Covering what somebody buys. */
export const routes = pagesOf({ domain: 'services/insurance' }, [
  {
    page: 'own',
    name: 'insurance-quote',
    title: 'Insurance quote',
    load: async () =>
      (await import('@marketplace/services/insurance/feature-insurance-quote'))
        .InsuranceQuotePage,
  },
  {
    page: 'own',
    name: 'my-policy',
    title: 'My policy',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/insurance/feature-my-policy'))
        .MyPolicyPage,
  },
]);
