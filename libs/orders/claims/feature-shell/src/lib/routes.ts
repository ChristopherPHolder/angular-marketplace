import { pagesOf } from '@marketplace/core/kinds/feature';

/** When buyer and seller can't agree. */
export const routes = pagesOf(
  { domain: 'orders/claims', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'claims',
      title: 'Claims',
      load: async () =>
        (await import('@marketplace/orders/claims/feature-claims')).ClaimsPage,
    },
    {
      page: 'own',
      name: 'open-a-claim',
      title: 'Open a claim',
      load: async () =>
        (await import('@marketplace/orders/claims/feature-open-a-claim'))
          .OpenAClaimPage,
    },
    {
      page: 'own',
      name: 'claim',
      title: 'Claim',
      needsId: true,
      load: async () =>
        (await import('@marketplace/orders/claims/feature-claim')).ClaimPage,
    },
  ],
);
