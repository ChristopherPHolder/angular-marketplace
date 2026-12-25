import { pagesOf } from '@marketplace/core/kinds/feature';

/** Points for coming back. */
export const routes = pagesOf(
  { domain: 'account/loyalty', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'membership',
      title: 'Membership',
      load: async () =>
        (await import('@marketplace/account/loyalty/feature-membership'))
          .MembershipPage,
    },
    {
      page: 'own',
      name: 'rewards',
      title: 'Rewards',
      load: async () =>
        (await import('@marketplace/account/loyalty/feature-rewards'))
          .RewardsPage,
    },
  ],
);
